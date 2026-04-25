import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/session";
import { hasPermission, type Permission, type Role } from "@/lib/rbac/permissions";

export async function requirePermission(permission: Permission) {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/login");
  }

  if (!hasPermission(session.role, permission)) {
    redirect("/login");
  }

  return session;
}

export async function requireRole(allowedRoles: Role[]) {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/login");
  }

  if (!allowedRoles.includes(session.role)) {
    redirect("/login");
  }

  return session;
}

export async function assertPermission(permission: Permission) {
  const session = await getCurrentSession();

  if (!session) {
    throw new Error("Authentication required.");
  }

  if (!hasPermission(session.role, permission)) {
    throw new Error("Permission denied.");
  }

  return session;
}
