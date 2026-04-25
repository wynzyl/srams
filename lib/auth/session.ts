import { createHash, randomBytes, randomUUID } from "node:crypto";
import { and, eq, gt, isNull } from "drizzle-orm";
import { cookies } from "next/headers";
import { db } from "@/lib/db/client";
import { sessions, users, type User } from "@/lib/db/schema";
import {
  createSessionCookieValue,
  parseSessionCookieValue,
  SESSION_COOKIE_NAME,
} from "@/lib/auth/cookies";
import { ROLES, type Role } from "@/lib/rbac/permissions";

export type AuthSession = {
  sessionId: string;
  userId: string;
  role: Role;
  expiresAt: Date;
};

const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const SESSION_RENEWAL_WINDOW_MS = 60 * 60 * 1000;

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("base64url");
}

function isRole(value: string): value is Role {
  return ROLES.includes(value as Role);
}

function buildCookie(token: string, session: AuthSession) {
  return createSessionCookieValue(token, {
    sessionId: session.sessionId,
    userId: session.userId,
    role: session.role,
    expiresAt: session.expiresAt.getTime(),
  });
}

export function sessionCookieOptions(expiresAt: Date) {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  };
}

export function expiredSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0),
  };
}

export async function createSession(user: Pick<User, "id" | "role">) {
  if (!isRole(user.role)) {
    throw new Error("Cannot create a session for an unknown role.");
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);
  const sessionId = randomUUID();
  const token = randomBytes(32).toString("base64url");
  const session: AuthSession = {
    sessionId,
    userId: user.id,
    role: user.role,
    expiresAt,
  };

  await db.insert(sessions).values({
    id: sessionId,
    userId: user.id,
    tokenHash: hashSessionToken(token),
    roleSnapshot: user.role,
    expiresAt,
    lastRenewedAt: now,
    createdAt: now,
  });

  return {
    session,
    cookieValue: buildCookie(token, session),
  };
}

export async function resolveSessionCookieValue(
  cookieValue: string | undefined,
  options: { renew?: boolean } = {},
) {
  const parsedCookie = parseSessionCookieValue(cookieValue);

  if (!parsedCookie) {
    return null;
  }

  const now = new Date();
  const row = await db
    .select({
      sessionId: sessions.id,
      userId: users.id,
      userRole: users.role,
      expiresAt: sessions.expiresAt,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(
      and(
        eq(sessions.id, parsedCookie.payload.sessionId),
        eq(sessions.tokenHash, hashSessionToken(parsedCookie.token)),
        isNull(sessions.revokedAt),
        gt(sessions.expiresAt, now),
        eq(users.status, "active"),
        isNull(users.deletedAt),
      ),
    )
    .get();

  if (!row || !isRole(row.userRole)) {
    return null;
  }

  let session: AuthSession = {
    sessionId: row.sessionId,
    userId: row.userId,
    role: row.userRole,
    expiresAt: row.expiresAt,
  };
  let renewedCookieValue: string | null = null;

  if (options.renew && row.expiresAt.getTime() - now.getTime() <= SESSION_RENEWAL_WINDOW_MS) {
    const renewedExpiresAt = new Date(now.getTime() + SESSION_TTL_MS);

    await db
      .update(sessions)
      .set({
        expiresAt: renewedExpiresAt,
        lastRenewedAt: now,
        roleSnapshot: row.userRole,
      })
      .where(eq(sessions.id, row.sessionId));

    session = {
      ...session,
      expiresAt: renewedExpiresAt,
    };
    renewedCookieValue = buildCookie(parsedCookie.token, session);
  }

  return {
    session,
    renewedCookieValue,
  };
}

export async function getCurrentSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const resolvedSession = await resolveSessionCookieValue(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
  );

  return resolvedSession?.session ?? null;
}

export async function revokeCurrentSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const resolvedSession = await resolveSessionCookieValue(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
  );

  if (!resolvedSession) {
    return null;
  }

  await db
    .update(sessions)
    .set({ revokedAt: new Date() })
    .where(eq(sessions.id, resolvedSession.session.sessionId));

  return resolvedSession.session;
}
