import "dotenv/config";

import { v2 as cloudinary } from "cloudinary";

import { prisma } from "~/shared/db";

const DEFAULT_OLDER_THAN_HOURS = 24;
const PAGE_SIZE = 500;

type CloudinaryAsset = {
  public_id: string;
  created_at: string;
  bytes?: number;
};

function readRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} is required.`);
  }

  return value;
}

function parseOlderThanHours(): number {
  const argument = process.argv.find((value) =>
    value.startsWith("--older-than-hours="),
  );

  if (!argument) {
    return DEFAULT_OLDER_THAN_HOURS;
  }

  const hours = Number(argument.split("=")[1]);

  return Number.isFinite(hours) && hours >= 0
    ? hours
    : DEFAULT_OLDER_THAN_HOURS;
}

async function listAssets(prefix: string): Promise<CloudinaryAsset[]> {
  const assets: CloudinaryAsset[] = [];
  let nextCursor: string | undefined;

  do {
    const page = await cloudinary.api.resources({
      resource_type: "image",
      type: "upload",
      prefix,
      max_results: PAGE_SIZE,
      ...(nextCursor ? { next_cursor: nextCursor } : {}),
    });

    assets.push(...(page.resources as CloudinaryAsset[]));
    nextCursor = page.next_cursor;
  } while (nextCursor);

  return assets;
}

async function main(): Promise<void> {
  const apply = process.argv.includes("--apply");
  const olderThanHours = parseOlderThanHours();
  const folder = process.env.CLOUDINARY_FOLDER?.trim() || "lune/dev";

  cloudinary.config({
    cloud_name: readRequiredEnv("CLOUDINARY_CLOUD_NAME"),
    api_key: readRequiredEnv("CLOUDINARY_API_KEY"),
    api_secret: readRequiredEnv("CLOUDINARY_API_SECRET"),
    secure: true,
  });

  const rows = await prisma.jewelry.findMany({
    where: { imagePublicId: { not: null } },
    select: { imagePublicId: true },
  });

  const referenced = new Set(
    rows.flatMap((row) => (row.imagePublicId ? [row.imagePublicId] : [])),
  );

  const cutoff = Date.now() - olderThanHours * 60 * 60 * 1000;
  const assets = await listAssets(`${folder}/`);

  const candidates = assets.filter((asset) => {
    if (referenced.has(asset.public_id)) {
      return false;
    }

    const createdAt = Date.parse(asset.created_at);

    return Number.isFinite(createdAt) && createdAt <= cutoff;
  });

  console.log(`Folder: ${folder}`);
  console.log(`Referenced assets: ${referenced.size}`);
  console.log(`Assets in folder: ${assets.length}`);
  console.log(
    `Orphan candidates older than ${olderThanHours}h: ${candidates.length}`,
  );

  for (const asset of candidates) {
    console.log(
      `  ${asset.public_id} (${asset.bytes ?? "unknown"} bytes, ${asset.created_at})`,
    );
  }

  if (!apply) {
    console.log("Dry run. Re-run with --apply to delete these assets.");
    return;
  }

  for (const asset of candidates) {
    try {
      await cloudinary.uploader.destroy(asset.public_id, {
        resource_type: "image",
        invalidate: true,
      });
      console.log(`Deleted ${asset.public_id}`);
    } catch (error) {
      console.error(`Failed to delete ${asset.public_id}`, error);
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
