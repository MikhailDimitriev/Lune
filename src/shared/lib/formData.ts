/**
 * FormData values can be files or null; server actions only need text fields.
 * Missing or non-text values collapse to an empty string so schemas own the rules.
 */
export function readFormString(formData: FormData, key: string): string {
  const value = formData.get(key);

  return typeof value === "string" ? value : "";
}
