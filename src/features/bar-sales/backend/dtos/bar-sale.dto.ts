import type { Prisma } from "@/generated/prisma/client";

export const barSaleSelect = { id: true, totalCents: true, createdAt: true } as const satisfies Prisma.BarSaleSelect;
