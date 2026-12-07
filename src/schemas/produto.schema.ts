import { z } from 'zod';

export const produtoSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string(),
  category: z.string(),
  price: z.number().nonnegative(),
  discountPercentage: z.number(),
  rating: z.number().min(0).max(5),
  stock: z.number().int().nonnegative(),
  tags: z.array(z.string()),
  brand: z.string().optional(),
  sku: z.string(),
  thumbnail: z.string().url(),
  images: z.array(z.string().url()),
});

export const listaProdutosSchema = z.object({
  products: z.array(produtoSchema),
  total: z.number().int(),
  skip: z.number().int(),
  limit: z.number().int(),
});

export type Produto = z.infer<typeof produtoSchema>;
