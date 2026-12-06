import {PrismaClient} from "./generated/client";
import {Pool} from "pg";
import {PrismaPg} from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined }

function readPoolMax(): number {
  const configured = Number(process.env.DATABASE_POOL_MAX)

  return Number.isInteger(configured) && configured > 0 ? configured : 5
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: readPoolMax(),
  idleTimeoutMillis: 30_000,
})

const adapter = new PrismaPg(pool)
export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma
}
