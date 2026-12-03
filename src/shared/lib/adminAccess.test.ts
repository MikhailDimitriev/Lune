import { describe, expect, it } from "vitest";

import { resolveAdminAccess } from "./adminAccess";

describe("resolveAdminAccess", () => {
  it("requires login when there is no user", () => {
    expect(resolveAdminAccess(null)).toBe("login");
    expect(resolveAdminAccess(undefined)).toBe("login");
  });

  it("forbids users without the admin role", () => {
    expect(resolveAdminAccess({ role: "USER" })).toBe("forbidden");
    expect(resolveAdminAccess({})).toBe("forbidden");
  });

  it("allows admins", () => {
    expect(resolveAdminAccess({ role: "ADMIN" })).toBe("allow");
  });
});
