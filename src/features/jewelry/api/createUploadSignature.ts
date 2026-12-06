"use server";

import { requireAdminUser } from "~/shared/lib/requireAdmin";

import {
  createUploadSignature as createCloudinaryUploadSignature,
  isCloudinaryConfigured,
} from "../lib/cloudinaryStorage";
import { VALIDATION_ERRORS } from "../lib/constants";
import type { CreateUploadSignatureResult } from "../model/types";

export async function createUploadSignatureAction(): Promise<CreateUploadSignatureResult> {
  await requireAdminUser();

  if (!isCloudinaryConfigured()) {
    return { success: false, error: VALIDATION_ERRORS.uploadNotConfigured };
  }

  const signature = createCloudinaryUploadSignature();

  if (!signature) {
    return { success: false, error: VALIDATION_ERRORS.uploadNotConfigured };
  }

  return { success: true, data: signature };
}
