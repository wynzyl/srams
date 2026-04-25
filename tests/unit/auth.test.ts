import { describe, expect, it, beforeAll } from "vitest";
import {
  createSessionCookieValue,
  parseSessionCookieValue,
} from "@/lib/auth/cookies";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

describe("auth primitives", () => {
  beforeAll(() => {
    process.env.AUTH_SECRET = "test-auth-secret-with-at-least-32-chars";
  });

  it("verifies valid scrypt password hashes", async () => {
    const hash = await hashPassword("correct horse battery staple");

    await expect(verifyPassword("correct horse battery staple", hash)).resolves.toBe(true);
    await expect(verifyPassword("wrong password", hash)).resolves.toBe(false);
  });

  it("rejects tampered session cookies", () => {
    const cookieValue = createSessionCookieValue("session-token", {
      sessionId: "session_1",
      userId: "user_1",
      role: "admin",
      expiresAt: Date.now() + 60_000,
    });

    expect(parseSessionCookieValue(cookieValue)).not.toBeNull();
    expect(parseSessionCookieValue(`${cookieValue}tampered`)).toBeNull();
  });

  it("rejects expired session cookies", () => {
    const cookieValue = createSessionCookieValue("session-token", {
      sessionId: "session_1",
      userId: "user_1",
      role: "admin",
      expiresAt: Date.now() - 1,
    });

    expect(parseSessionCookieValue(cookieValue)).toBeNull();
  });
});
