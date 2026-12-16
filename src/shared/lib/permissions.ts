// Única fuente de verdad de los roles: la usan permisos, contrato de users, seed y migración.
export const ROLES = ["ADMIN", "STAFF"] as const;
export type Role = (typeof ROLES)[number];

export function isRole(value: string): value is Role {
  return (ROLES as readonly string[]).includes(value);
}

export function canAccess(role: Role, allowed: readonly Role[]) {
  return allowed.includes(role);
}
