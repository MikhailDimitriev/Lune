/**
 * One-off: moves "Night Sky" from bracelets to necklaces.
 * Usage: npx tsx scripts/set-night-sky-necklace.ts
 */
import "dotenv/config";

import { prisma } from "~/shared/db";

async function main(): Promise<void> {
  const row = await prisma.jewelry.findFirst({ where: { name: "Night Sky" } });

  if (!row) {
    console.log('No item named "Night Sky" found. Nothing changed.');
    return;
  }

  await prisma.jewelry.update({ where: { id: row.id }, data: { type: "necklace" } });
  console.log(`Updated #${row.id} Night Sky: ${row.type} -> necklace. Done.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
