import type { Role } from "@/lib/rbac/permissions";

export type AuthSession = {
  userId: string;
  role: Role;
  expiresAt: Date;
};

export async function getCurrentSession(): Promise<AuthSession | null> {
  // Real session storage and cookie verification belong in the auth milestone.
  return null;
}
