export const EMAIL_MAX_LENGTH = 254;

/**
 * Single place where an email turns into its canonical form.
 * Keeps unique lookups consistent across registration, login and the database.
 */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}
