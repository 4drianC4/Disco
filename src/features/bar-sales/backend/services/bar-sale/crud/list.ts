import "server-only";
import { prisma } from "@/shared/lib/prisma";
import { barSaleSelect } from "@/features/bar-sales/backend/dtos/bar-sale.dto";

export function listBarSales() {
  return prisma.barSale.findMany({ select: barSaleSelect, orderBy: [{ createdAt: "desc" }], take: 50 });
}
