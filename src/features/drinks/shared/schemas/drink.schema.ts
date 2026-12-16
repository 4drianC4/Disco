import { z } from "zod";

export const drinkDtoSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  priceCents: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative(),
});
export const drinkListSchema = z.array(drinkDtoSchema);
export type DrinkDto = z.infer<typeof drinkDtoSchema>;

// Query params llegan como texto: solo enteros >= 0 escritos con dígitos.
const stockParam = z.string().regex(/^\d+$/, "Debe ser un entero mayor o igual a 0")
  .transform(Number).pipe(z.number().int().max(1_000_000));

export const drinkStockFilterSchema = z.object({
  min: stockParam.optional(),
  max: stockParam.optional(),
}).strict()
  .refine((f) => f.min !== undefined || f.max !== undefined, { message: "Indica min o max" })
  .refine((f) => f.min === undefined || f.max === undefined || f.min <= f.max, {
    message: "min no puede ser mayor que max", path: ["min"],
  });
export type DrinkStockFilter = z.infer<typeof drinkStockFilterSchema>;
