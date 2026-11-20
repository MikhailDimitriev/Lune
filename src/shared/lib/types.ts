export type ActionResult =
  | { success: true; data?: unknown }
  | { success: false; error: string };
