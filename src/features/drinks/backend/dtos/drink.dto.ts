import type { Prisma } from "@/generated/prisma/client";

export const drinkSelect = { id: true, name: true, priceCents: true, stock: true } as const satisfies Prisma.DrinkSelect;
