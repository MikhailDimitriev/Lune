import "dotenv/config";

import { execSync } from "node:child_process";

import { Pool } from "pg";

function getTestDatabaseUrl(): string {
  const explicitUrl = process.env.TEST_DATABASE_URL;

  if (explicitUrl) {
    return explicitUrl;
  }

  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is required to derive the integration test database.",
    );
  }

  const url = new URL(databaseUrl);
  const databaseName = url.pathname.slice(1);

  if (!databaseName.endsWith("_test")) {
    url.pathname = `/${databaseName}_test`;
  }

  return url.toString();
}

async function ensureDatabaseExists(testDatabaseUrl: string): Promise<void> {
  const url = new URL(testDatabaseUrl);
  const databaseName = decodeURIComponent(url.pathname.slice(1));

  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(databaseName)) {
    throw new Error(`Unsafe test database name: ${databaseName}`);
  }

  const adminUrl = new URL(testDatabaseUrl);
  adminUrl.pathname = "/postgres";

  const pool = new Pool({
    connectionString: adminUrl.toString(),
    application_name: "lune-test-setup",
  });

  try {
    await pool.query(`CREATE DATABASE "${databaseName}"`);
    console.log(`Created test database "${databaseName}".`);
  } catch (error) {
    const code = (error as { code?: string }).code;

    if (code !== "42P04") {
      throw error;
    }
  } finally {
    await pool.end();
  }
}

async function main(): Promise<void> {
  const testDatabaseUrl = getTestDatabaseUrl();

  await ensureDatabaseExists(testDatabaseUrl);

  const env = {
    ...process.env,
    DATABASE_URL: testDatabaseUrl,
  };

  console.log("Applying migrations to the test database...");
  execSync("npx prisma migrate deploy", { env, stdio: "inherit" });

  console.log("Running integration tests...");
  execSync("npx vitest run --config vitest.integration.config.ts", {
    env,
    stdio: "inherit",
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
