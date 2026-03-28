import { z } from 'zod';

export const creatorApplySchema = z.object({
  body: z.object({
    storeName: z.string().min(2),
    slug: z.string().min(2),
    category: z.string().min(2),
    description: z.string().min(10)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
