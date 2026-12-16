import "server-only";
import { forbidden, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/shared/lib/prisma";
import { ApiError } from "./api-error";
import { canAccess, isRole, type Role } from "./permissions";

export async function requireRoles(allowed: readonly Role[]) {
  const session = await auth();
  if (!session?.user.id) throw new ApiError(401, "Inicia sesión");
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, active: true, role: { select: { name: true } } },
  });
  if (!user || !user.active) throw new ApiError(401, "Sesión no válida");
  const role = user.role.name;
  if (!isRole(role) || !canAccess(role, allowed)) throw new ApiError(403, "Sin permiso");
  return { id: user.id, role };
}

export async function requirePageRoles(allowed: readonly Role[]) {
  try {
    return await requireRoles(allowed);
  } catch (error: unknown) {
    if (error instanceof ApiError && error.status === 401) redirect("/login");
    if (error instanceof ApiError && error.status === 403) forbidden();
    throw error;
  }
}
