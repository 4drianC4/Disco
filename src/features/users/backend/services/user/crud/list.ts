import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { toUserDto, userSelect } from "@/features/users/backend/dtos/user.dto";

export async function listUsers() {
  const rows = await prisma.user.findMany({ select: userSelect, orderBy: [{ name: "asc" }], take: 50 });
  return rows.map(toUserDto);
}
