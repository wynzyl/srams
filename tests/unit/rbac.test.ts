import { describe, expect, it } from "vitest";
import { hasPermission } from "@/lib/rbac/permissions";

describe("RBAC permissions", () => {
  it("allows admin to manage users", () => {
    expect(hasPermission("admin", "user:manage")).toBe(true);
  });

  it("does not allow cashier to encode grades", () => {
    expect(hasPermission("cashier", "grade:encode")).toBe(false);
  });

  it("allows teacher to encode grades", () => {
    expect(hasPermission("teacher", "grade:encode")).toBe(true);
  });
});
