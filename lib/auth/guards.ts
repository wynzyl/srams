import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/session";
import { hasPermission, type Permission } from "@/lib/rbac/permissions";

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
