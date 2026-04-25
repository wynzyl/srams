"use server";

import { randomUUID } from "node:crypto";
import { and, count, eq, gte, isNull } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { recordAuditEvent } from "@/actions/audit.actions";
import { createSession, expiredSessionCookieOptions, revokeCurrentSession, sessionCookieOptions } from "@/lib/auth/session";
import { verifyPassword } from "@/lib/auth/password";
import { db } from "@/lib/db/client";
import { loginAttempts, users } from "@/lib/db/schema";
import { loginSchema } from "@/lib/validators/auth";

export type LoginActionState = {
  status: "idle" | "error";
  message: string;
};

const INVALID_LOGIN_MESSAGE = "Invalid email or password.";
const FAILED_LOGIN_BURST_THRESHOLD = 5;
const FAILED_LOGIN_BURST_WINDOW_MS = 15 * 60 * 1000;

async function recordLoginAttempt(input: {
  email: string;
  successful: boolean;
  actorId?: string;
}) {
  await db.insert(loginAttempts).values({
    id: randomUUID(),
    email: input.email,
    successful: input.successful,
    actorId: input.actorId,
    createdAt: new Date(),
  });
}

async function auditFailedLoginBurst(email: string) {
  const windowStart = new Date(Date.now() - FAILED_LOGIN_BURST_WINDOW_MS);
  const row = await db
    .select({ total: count() })
    .from(loginAttempts)
    .where(
      and(
        eq(loginAttempts.email, email),
        eq(loginAttempts.successful, false),
        gte(loginAttempts.createdAt, windowStart),
      ),
    )
    .get();

  if ((row?.total ?? 0) >= FAILED_LOGIN_BURST_THRESHOLD) {
    await recordAuditEvent({
      action: "auth.failed_login_burst",
      targetEntity: "users",
      targetId: email,
      newStateSummary: `${row?.total ?? 0} failed login attempts in 15 minutes`,
    });
  }
}

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const parsedInput = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsedInput.success) {
    return {
      status: "error",
      message: INVALID_LOGIN_MESSAGE,
    };
  }

  const { email, password } = parsedInput.data;
  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.email, email), eq(users.status, "active"), isNull(users.deletedAt)))
    .get();

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    await recordLoginAttempt({ email, successful: false, actorId: user?.id });
    await auditFailedLoginBurst(email);

    return {
      status: "error",
      message: INVALID_LOGIN_MESSAGE,
    };
  }

  const { session, cookieValue } = await createSession(user);
  const cookieStore = await cookies();

  cookieStore.set({
    ...sessionCookieOptions(session.expiresAt),
    value: cookieValue,
  });

  await recordLoginAttempt({ email, successful: true, actorId: user.id });
  await recordAuditEvent({
    actorId: user.id,
    action: "auth.login",
    targetEntity: "sessions",
    targetId: session.sessionId,
  });

  redirect("/dashboard");
}

export async function logoutAction() {
  const session = await revokeCurrentSession();
  const cookieStore = await cookies();

  cookieStore.set({
    ...expiredSessionCookieOptions(),
    value: "",
  });

  if (session) {
    await recordAuditEvent({
      actorId: session.userId,
      action: "auth.logout",
      targetEntity: "sessions",
      targetId: session.sessionId,
    });
  }

  redirect("/login");
}
