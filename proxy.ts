import { NextResponse, type NextRequest } from "next/server";
import {
  resolveSessionCookieValue,
  sessionCookieOptions,
} from "@/lib/auth/session";
import { SESSION_COOKIE_NAME } from "@/lib/auth/cookies";
import type { Role } from "@/lib/rbac/permissions";
import { securityHeaders } from "@/lib/security/headers";

const PROTECTED_PATH_ROLES: Array<{ prefix: string; roles: Role[] }> = [
  { prefix: "/admin", roles: ["admin"] },
  { prefix: "/registrar", roles: ["admin", "registrar"] },
  { prefix: "/finance", roles: ["admin", "finance_officer"] },
  { prefix: "/cashier", roles: ["admin", "cashier"] },
  { prefix: "/teacher", roles: ["admin", "teacher"] },
  { prefix: "/student", roles: ["admin", "student"] },
  { prefix: "/parent", roles: ["admin", "parent"] },
  {
    prefix: "/dashboard",
    roles: ["admin", "registrar", "finance_officer", "cashier", "teacher", "student", "parent"],
  },
];

function getAllowedRoles(pathname: string) {
  return PROTECTED_PATH_ROLES.find((entry) => pathname.startsWith(entry.prefix))?.roles ?? null;
}

function loginRedirect(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("next", request.nextUrl.pathname);

  const response = NextResponse.redirect(url);

  for (const [key, value] of securityHeaders) {
    response.headers.set(key, value);
  }

  return response;
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const allowedRoles = getAllowedRoles(pathname);
  const response = NextResponse.next();

  for (const [key, value] of securityHeaders) {
    response.headers.set(key, value);
  }

  if (pathname !== "/login" && !allowedRoles) {
    return response;
  }

  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const resolvedSession = await resolveSessionCookieValue(sessionCookie, { renew: true });

  if (pathname === "/login" && resolvedSession) {
    const redirectResponse = NextResponse.redirect(new URL("/dashboard", request.url));

    for (const [key, value] of securityHeaders) {
      redirectResponse.headers.set(key, value);
    }

    return redirectResponse;
  }

  if (!allowedRoles) {
    return response;
  }

  if (!resolvedSession || !allowedRoles.includes(resolvedSession.session.role)) {
    return loginRedirect(request);
  }

  if (resolvedSession.renewedCookieValue) {
    response.cookies.set({
      ...sessionCookieOptions(resolvedSession.session.expiresAt),
      value: resolvedSession.renewedCookieValue,
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
