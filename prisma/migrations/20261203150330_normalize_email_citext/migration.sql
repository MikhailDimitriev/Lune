-- Case-insensitive email addresses (Test@Mail.com and test@mail.com are one account).
CREATE EXTENSION IF NOT EXISTS citext;

-- Refuse to continue if normalization would merge two existing accounts.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM "User"
    GROUP BY lower(trim("email"))
    HAVING count(*) > 1
  ) THEN
    RAISE EXCEPTION 'Duplicate emails after normalization; resolve them manually before applying this migration.';
  END IF;
END $$;

-- Normalize existing values before switching the column type.
UPDATE "User" SET "email" = lower(trim("email"));

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "email" SET DATA TYPE CITEXT;
