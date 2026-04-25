export const ROLES = [
  "admin",
  "registrar",
  "finance_officer",
  "cashier",
  "teacher",
  "student",
  "parent",
] as const;

export type Role = (typeof ROLES)[number];

export const PERMISSIONS = [
  "dashboard:view",
  "registration:manage",
  "enrollment:manage",
  "student:read",
  "student:manage",
  "assessment:manage",
  "payment:post",
  "payment:void",
  "ledger:read",
  "invoice:send",
  "grade:encode",
  "grade:lock",
  "report:finance",
  "report:academic",
  "user:manage",
  "audit:read",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: [...PERMISSIONS],
  registrar: [
    "dashboard:view",
    "registration:manage",
    "enrollment:manage",
    "student:read",
    "student:manage",
    "report:academic",
  ],
  finance_officer: [
    "dashboard:view",
    "student:read",
    "assessment:manage",
    "ledger:read",
    "invoice:send",
    "report:finance",
  ],
  cashier: ["dashboard:view", "student:read", "payment:post", "payment:void", "ledger:read"],
  teacher: ["dashboard:view", "student:read", "grade:encode", "report:academic"],
  student: ["dashboard:view", "ledger:read"],
  parent: ["dashboard:view", "student:read", "ledger:read"],
};

export function hasPermission(role: Role, permission: Permission) {
  return ROLE_PERMISSIONS[role].includes(permission);
}
