import "server-only";

import { randomUUID } from "node:crypto";

import { v2 as cloudinary } from "cloudinary";

import {
  CLOUDINARY_ALLOWED_FORMATS,
  DEFAULT_CLOUDINARY_FOLDER,
  MAX_IMAGE_SIZE_BYTES,
  VALIDATION_ERRORS,
} from "./constants";

const CLOUDINARY_HOST = "res.cloudinary.com";
const CLOUDINARY_UPLOAD_SEGMENT = "/image/upload/";
const VERSION_SEGMENT = /^v\d+\//;

type CloudinaryConfig = {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  folder: string;
};

export type CloudinaryUploadSignature = {
  cloudName: string;
  apiKey: string;
  folder: string;
  publicId: string;
  timestamp: number;
  signature: string;
  allowedFormats: string;
};

export type VerifyJewelryImageResult =
  | { success: true }
  | { success: false; error: string };

function normalizeFolder(value: string | undefined): string {
  const folder = value?.trim().replace(/^\/+|\/+$/g, "") ?? "";

  return folder || DEFAULT_CLOUDINARY_FOLDER;
}

function readCloudinaryConfig(): CloudinaryConfig | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (!cloudName || !apiKey || !apiSecret) {
    return null;
  }

  return {
    cloudName,
    apiKey,
    apiSecret,
    folder: normalizeFolder(process.env.CLOUDINARY_FOLDER),
  };
}

function configureCloudinary(config: CloudinaryConfig): void {
  cloudinary.config({
    cloud_name: config.cloudName,
    api_key: config.apiKey,
    api_secret: config.apiSecret,
    secure: true,
  });
}

function getCloudinaryHttpCode(error: unknown): number | null {
  if (typeof error !== "object" || error === null) {
    return null;
  }

  const record = error as Record<string, unknown>;

  if (typeof record.http_code === "number") {
    return record.http_code;
  }

  const nested = record.error;

  if (typeof nested === "object" && nested !== null) {
    const nestedCode = (nested as Record<string, unknown>).http_code;

    if (typeof nestedCode === "number") {
      return nestedCode;
    }
  }

  return null;
}

function isValidCloudinaryPublicId(
  publicId: string,
  folder: string,
): boolean {
  if (!publicId || publicId !== publicId.trim()) {
    return false;
  }

  if (
    publicId.startsWith("/") ||
    publicId.includes("..") ||
    publicId.includes("?") ||
    publicId.includes("#")
  ) {
    return false;
  }

  return (
    publicId.startsWith(`${folder}/`) && publicId.length > folder.length + 1
  );
}

export function isCloudinaryConfigured(): boolean {
  return readCloudinaryConfig() !== null;
}

export function getCloudinaryFolder(): string | null {
  return readCloudinaryConfig()?.folder ?? null;
}

export function isJewelryImagePublicId(publicId: string): boolean {
  const config = readCloudinaryConfig();

  return config
    ? isValidCloudinaryPublicId(publicId, config.folder)
    : false;
}

export function createUploadSignature(): CloudinaryUploadSignature | null {
  const config = readCloudinaryConfig();

  if (!config) {
    return null;
  }

  configureCloudinary(config);

  const publicId = `jewelry-${randomUUID()}`;
  const timestamp = Math.floor(Date.now() / 1000);
  const allowedFormats = CLOUDINARY_ALLOWED_FORMATS.join(",");

  const signature = cloudinary.utils.api_sign_request(
    {
      folder: config.folder,
      public_id: publicId,
      timestamp,
      allowed_formats: allowedFormats,
    },
    config.apiSecret,
  );

  return {
    cloudName: config.cloudName,
    apiKey: config.apiKey,
    folder: config.folder,
    publicId,
    timestamp,
    signature,
    allowedFormats,
  };
}

export function isOwnJewelryImage(url: string, publicId: string): boolean {
  const config = readCloudinaryConfig();

  if (!config || !isValidCloudinaryPublicId(publicId, config.folder)) {
    return false;
  }

  let parsed: URL;

  try {
    parsed = new URL(url);
  } catch {
    return false;
  }

  if (parsed.protocol !== "https:" || parsed.hostname !== CLOUDINARY_HOST) {
    return false;
  }

  const expectedPrefix = `/${config.cloudName}${CLOUDINARY_UPLOAD_SEGMENT}`;

  if (!parsed.pathname.startsWith(expectedPrefix)) {
    return false;
  }

  const assetPath = parsed.pathname
    .slice(expectedPrefix.length)
    .replace(VERSION_SEGMENT, "");

  let decodedAssetPath: string;

  try {
    decodedAssetPath = decodeURIComponent(assetPath);
  } catch {
    return false;
  }

  const assetPublicId = decodedAssetPath.replace(/\.[^/.]+$/, "");

  return assetPublicId === publicId;
}

export async function verifyJewelryImage(
  url: string,
  publicId: string,
): Promise<VerifyJewelryImageResult> {
  const config = readCloudinaryConfig();

  if (!config) {
    return { success: false, error: VALIDATION_ERRORS.uploadNotConfigured };
  }

  if (!isOwnJewelryImage(url, publicId)) {
    return { success: false, error: VALIDATION_ERRORS.invalidImage };
  }

  configureCloudinary(config);

  try {
    const resource = await cloudinary.api.resource(publicId, {
      resource_type: "image",
    });

    if (!resource || resource.resource_type !== "image") {
      return { success: false, error: VALIDATION_ERRORS.invalidImage };
    }

    if (
      typeof resource.bytes !== "number" ||
      !Number.isFinite(resource.bytes)
    ) {
      return { success: false, error: VALIDATION_ERRORS.invalidImage };
    }

    if (resource.bytes > MAX_IMAGE_SIZE_BYTES) {
      return { success: false, error: VALIDATION_ERRORS.imageTooLarge };
    }

    const format =
      typeof resource.format === "string"
        ? resource.format.toLowerCase()
        : "";

    if (!CLOUDINARY_ALLOWED_FORMATS.includes(format)) {
      return { success: false, error: VALIDATION_ERRORS.invalidImage };
    }

    if (
      typeof resource.secure_url !== "string" ||
      resource.secure_url !== url
    ) {
      return { success: false, error: VALIDATION_ERRORS.invalidImage };
    }

    return { success: true };
  } catch (error) {
    if (getCloudinaryHttpCode(error) === 404) {
      return { success: false, error: VALIDATION_ERRORS.invalidImage };
    }

    console.error("Failed to verify Cloudinary image", error);

    return { success: false, error: VALIDATION_ERRORS.uploadFailed };
  }
}

export async function deleteJewelryImage(publicId: string): Promise<void> {
  const config = readCloudinaryConfig();

  if (!config || !isValidCloudinaryPublicId(publicId, config.folder)) {
    return;
  }

  configureCloudinary(config);

  try {
    await cloudinary.uploader.destroy(publicId, { invalidate: true });
  } catch (error) {
    console.error("Failed to delete Cloudinary image", error);
  }
}
