import type { Prisma } from "@/generated/prisma/client";
import { userRoleSchema, type UserDto } from "@/features/users/shared/schemas/user.schema";

// Columnas públicas: nunca passwordHash.
export const userSelect = {
  id: true,
  name: true,
  email: true,
  role: { select: { name: true } },
} as const satisfies Prisma.UserSelect;

export type UserRow = Prisma.UserGetPayload<{ select: typeof userSelect }>;

// Un nombre de rol fuera de ROLES es un dato corrupto: falla aquí, no en el cliente.
export function toUserDto(row: UserRow): UserDto {
  return { id: row.id, name: row.name, email: row.email, role: userRoleSchema.parse(row.role.name) };
}
