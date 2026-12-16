import { describe, expect, it } from "vitest";
import { drinkDtoSchema, drinkStockFilterSchema } from "./drink.schema";

const drink = { id: "00000000-0000-4000-8000-000000000002", name: "Agua", priceCents: 1000, stock: 24 };

describe("drinkDtoSchema", () => {
  it("acepta una bebida válida", () => {
    expect(drinkDtoSchema.safeParse(drink).success).toBe(true);
  });
  it("rechaza precio negativo", () => {
    expect(drinkDtoSchema.safeParse({ ...drink, priceCents: -1 }).success).toBe(false);
  });
  it("rechaza stock negativo", () => {
    expect(drinkDtoSchema.safeParse({ ...drink, stock: -1 }).success).toBe(false);
  });
});

describe("drinkStockFilterSchema", () => {
  it("convierte los query params a enteros", () => {
    expect(drinkStockFilterSchema.parse({ min: "5", max: "20" })).toEqual({ min: 5, max: 20 });
  });
  it("acepta solo un límite", () => {
    expect(drinkStockFilterSchema.parse({ max: "0" })).toEqual({ max: 0 });
  });
  it("exige al menos un límite", () => {
    expect(drinkStockFilterSchema.safeParse({}).success).toBe(false);
  });
  it("rechaza min mayor que max", () => {
    expect(drinkStockFilterSchema.safeParse({ min: "10", max: "2" }).success).toBe(false);
  });
  it("rechaza valores negativos, decimales o no numéricos", () => {
    for (const min of ["-1", "1.5", "abc", ""])
      expect(drinkStockFilterSchema.safeParse({ min }).success).toBe(false);
  });
  it("rechaza parámetros desconocidos", () => {
    expect(drinkStockFilterSchema.safeParse({ min: "1", foo: "x" }).success).toBe(false);
  });
});
