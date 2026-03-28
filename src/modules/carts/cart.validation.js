import { z } from 'zod';

export const addCartItemSchema = z.object({
  body: z.object({
    productId: z.string(),
    quantity: z.number().int().min(1).default(1)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
