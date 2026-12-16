import "server-only";
import { drinkStockFilterSchema } from "@/features/drinks/shared/schemas/drink.schema";
import { filterDrinksByStock } from "@/features/drinks/backend/services/drink/filter-by-stock";
import { requireRoles } from "@/shared/lib/access";
import { apiError } from "@/shared/lib/api-error";

// GET /api/drinks/by-stock?min=0&max=10
export async function getDrinksByStock(request: Request) {
  try {
    await requireRoles(["ADMIN", "STAFF"]);
    const params = Object.fromEntries(new URL(request.url).searchParams);
    const filter = drinkStockFilterSchema.parse(params);
    return Response.json(await filterDrinksByStock(filter));
  } catch (error: unknown) { return apiError(error); }
}
