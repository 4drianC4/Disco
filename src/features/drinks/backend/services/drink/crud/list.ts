import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { drinkSelect } from "@/features/drinks/backend/dtos/drink.dto";

export function listDrinks() {
  return prisma.drink.findMany({ select: drinkSelect, orderBy: [{ name: "asc" }], take: 50 });
}
