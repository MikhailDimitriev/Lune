/**
 * One-off script: refreshes the Lune catalog with the new photo collection.
 *
 * - updates the 5 existing pieces (new photo, and a new name where the old
 *   one no longer matches the photo)
 * - adds 7 new pieces
 *
 * Usage (from the project folder):
 *   npx tsx scripts/seed-new-collection.ts          -> dry run, changes nothing
 *   npx tsx scripts/seed-new-collection.ts --apply  -> uploads photos + writes to DB
 *
 * Photos are read from scripts/new-collection/<file>.png.
 * Old Cloudinary photos are NOT deleted. Before writing, the current rows are
 * saved to scripts/new-collection/backup-<timestamp>.json so they can be restored.
 */
import "dotenv/config";

import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { v2 as cloudinary } from "cloudinary";

import { prisma } from "~/shared/db";

const IMAGE_DIR = path.join(process.cwd(), "scripts", "new-collection");
const CLOUDINARY_FOLDER = "lune/jewelry";

type Item = {
  file: string;
  name: string;
  type: "necklace" | "earring" | "ring" | "bracelet";
  price: number;
  /** Name of the existing row to update. Omit to create a new row. */
  existingName?: string;
};

const items: Item[] = [
  // existing pieces (price kept as is)
  { file: "01-starlight-cascade.png", name: "Starlight Cascade", type: "earring", price: 499, existingName: "Starlight Cascade" },
  { file: "02-crystal-dewdrop.png", name: "Crystal Dewdrop", type: "ring", price: 299, existingName: "Crystal Butterfly" },
  { file: "03-starlight-dew.png", name: "Starlight Dew", type: "ring", price: 99, existingName: "Starlight Dew" },
  { file: "04-moonlit-blossom.png", name: "Moonlit Blossom", type: "bracelet", price: 249, existingName: "Moonlit Blossom" },
  { file: "05-crystal-teardrop.png", name: "Crystal Teardrop", type: "bracelet", price: 199, existingName: "Crystal Teardrop" },
  // new pieces
  { file: "06-little-star.png", name: "Little Star", type: "earring", price: 129 },
  { file: "07-starfall.png", name: "Starfall", type: "necklace", price: 179 },
  { file: "08-night-sky.png", name: "Night Sky", type: "bracelet", price: 149 },
  { file: "09-crescent-whisper.png", name: "Crescent Whisper", type: "earring", price: 159 },
  { file: "10-pearl-constellation.png", name: "Pearl Constellation", type: "necklace", price: 219 },
  { file: "11-pearl-blossom.png", name: "Pearl Blossom", type: "ring", price: 139 },
  { file: "12-moonlight-duet.png", name: "Moonlight Duet", type: "bracelet", price: 169 },
];

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is missing in .env`);
  return value;
}

async function main(): Promise<void> {
  const apply = process.argv.includes("--apply");

  cloudinary.config({
    cloud_name: requireEnv("CLOUDINARY_CLOUD_NAME"),
    api_key: requireEnv("CLOUDINARY_API_KEY"),
    api_secret: requireEnv("CLOUDINARY_API_SECRET"),
    secure: true,
  });

  // ---- plan ----
  const plan: { item: Item; action: "update" | "create" | "skip"; id?: number; reason?: string }[] = [];
  const missingFiles: string[] = [];

  for (const item of items) {
    if (!existsSync(path.join(IMAGE_DIR, item.file))) missingFiles.push(item.file);

    if (item.existingName) {
      const row =
        (await prisma.jewelry.findFirst({ where: { name: item.existingName } })) ??
        (await prisma.jewelry.findFirst({ where: { name: item.name } }));
      if (!row) {
        plan.push({ item, action: "skip", reason: `no row named "${item.existingName}"` });
      } else {
        plan.push({ item, action: "update", id: row.id });
      }
    } else {
      const already = await prisma.jewelry.findFirst({ where: { name: item.name } });
      plan.push(
        already
          ? { item, action: "skip", id: already.id, reason: "already exists" }
          : { item, action: "create" },
      );
    }
  }

  console.log("\nPlan:");
  for (const p of plan) {
    const target = p.action === "update" ? `#${p.id} "${p.item.existingName}" -> "${p.item.name}"` : `"${p.item.name}"`;
    console.log(`  ${p.action.toUpperCase().padEnd(6)} ${target}  [${p.item.type}, $${p.item.price}]  ${p.item.file}${p.reason ? `  (${p.reason})` : ""}`);
  }

  if (missingFiles.length) {
    console.log(`\nMissing photos in ${IMAGE_DIR}:`);
    for (const f of missingFiles) console.log(`  - ${f}`);
    console.log("Export them from Figma into that folder first. Nothing was changed.");
    return;
  }

  if (!apply) {
    console.log("\nDry run: nothing was changed. Run again with --apply to do it.");
    return;
  }

  // ---- backup ----
  const updateIds = plan.filter((p) => p.action === "update").map((p) => p.id!);
  const backupRows = await prisma.jewelry.findMany({ where: { id: { in: updateIds } } });
  mkdirSync(IMAGE_DIR, { recursive: true });
  const backupFile = path.join(IMAGE_DIR, `backup-${Date.now()}.json`);
  writeFileSync(backupFile, JSON.stringify(backupRows, null, 2));
  console.log(`\nBackup of current rows saved to ${backupFile}`);

  // ---- apply ----
  for (const p of plan) {
    if (p.action === "skip") continue;

    const upload = await cloudinary.uploader.upload(path.join(IMAGE_DIR, p.item.file), {
      folder: CLOUDINARY_FOLDER,
      public_id: `jewelry-${randomUUID()}`,
      overwrite: false,
      resource_type: "image",
    });

    const data = {
      name: p.item.name,
      type: p.item.type,
      price: p.item.price,
      image: upload.secure_url,
      imagePublicId: upload.public_id,
    };

    if (p.action === "update") {
      await prisma.jewelry.update({ where: { id: p.id! }, data });
      console.log(`  updated #${p.id} ${p.item.name}`);
    } else {
      const created = await prisma.jewelry.create({ data });
      console.log(`  created #${created.id} ${p.item.name}`);
    }
  }

  console.log("\nDone.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
