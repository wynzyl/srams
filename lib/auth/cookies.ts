import { createHmac, timingSafeEqual } from "node:crypto";
import { ROLES, type Role } from "@/lib/rbac/permissions";

export const SESSION_COOKIE_NAME = "srams_session";

export type SessionCookiePayload = {
  sessionId: string;
  userId: string;
  role: Role;
  expiresAt: number;
};

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be at least 32 characters for session signing.");
  }

  return secret;
}

function sign(value: string) {
  return createHmac("sha256", getAuthSecret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const aBuffer = Buffer.from(a);
  const bBuffer = Buffer.from(b);

  return aBuffer.length === bBuffer.length && timingSafeEqual(aBuffer, bBuffer);
}

function encodePayload(payload: SessionCookiePayload) {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}

function decodePayload(value: string): SessionCookiePayload | null {
  try {
    const payload = JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as SessionCookiePayload;

    if (
      typeof payload.sessionId !== "string" ||
      typeof payload.userId !== "string" ||
      !ROLES.includes(payload.role) ||
      typeof payload.expiresAt !== "number"
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function createSessionCookieValue(token: string, payload: SessionCookiePayload) {
  const encodedPayload = encodePayload(payload);
  const unsignedValue = `${token}.${encodedPayload}`;

  return `${unsignedValue}.${sign(unsignedValue)}`;
}

export function parseSessionCookieValue(value: string | undefined) {
  if (!value) {
    return null;
  }

  const parts = value.split(".");

  if (parts.length !== 3) {
    return null;
  }

  const [token, encodedPayload, signature] = parts;
  const unsignedValue = `${token}.${encodedPayload}`;

  if (!token || !encodedPayload || !signature || !safeEqual(signature, sign(unsignedValue))) {
    return null;
  }

  const payload = decodePayload(encodedPayload);

  if (!payload || payload.expiresAt <= Date.now()) {
    return null;
  }

  return {
    token,
    payload,
  };
}
