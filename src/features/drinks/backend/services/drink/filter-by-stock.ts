import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { drinkSelect } from "@/features/drinks/backend/dtos/drink.dto";
import type { DrinkStockFilter } from "@/features/drinks/shared/schemas/drink.schema";

// Bebidas cuyo stock está entre min y max (ambos incluidos), de menor a mayor stock.
export function filterDrinksByStock({ min, max }: DrinkStockFilter) {
  return prisma.drink.findMany({
    where: { stock: { gte: min, lte: max } },
    select: drinkSelect,
    orderBy: [{ stock: "asc" }, { name: "asc" }],
    take: 50,
  });
}
