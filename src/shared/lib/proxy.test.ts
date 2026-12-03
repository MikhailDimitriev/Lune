import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const authMock = vi.hoisted(() => vi.fn());

vi.mock("~/shared/auth", () => ({
  auth: authMock,
}));

import { proxy } from "../../../proxy";

const request = () => new NextRequest("http://localhost/admin/add-jewelry");

describe("admin proxy", () => {
  beforeEach(() => {
    authMock.mockReset();
  });

  it("redirects guests to the login page", async () => {
    authMock.mockResolvedValue(null);

    const response = await proxy(request());

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/login");
  });

  it("redirects non-admin users to the home page", async () => {
    authMock.mockResolvedValue({ user: { id: "user-1", role: "USER" } });

    const response = await proxy(request());

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/");
  });

  it("lets admins through", async () => {
    authMock.mockResolvedValue({ user: { id: "admin-1", role: "ADMIN" } });

    const response = await proxy(request());

    expect(response.status).toBe(200);
  });
});
