import { fetchJson } from "@/shared/lib/api-client";
import { drinkListSchema } from "../shared/schemas/drink.schema";

export function fetchDrinks(signal?: AbortSignal) {
  return fetchJson("/api/drinks", drinkListSchema, { signal });
}
