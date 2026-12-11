import { z } from "zod";

export const searchSchema = z.object({
  search: z
    .string()
    .trim()
    .min(
      2,
      "Ingrese al menos 2 caracteres"
    ),

  sortOption: z.enum([
    "name",
    "price-asc",
    "price-desc",
  ]),
});