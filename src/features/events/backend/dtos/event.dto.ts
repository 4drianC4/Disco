import type { Prisma } from "@/generated/prisma/client";

export const eventSelect = {
  id: true, name: true, startsAt: true, capacity: true, status: true,
} as const satisfies Prisma.EventSelect;
