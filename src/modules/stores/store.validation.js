import { z } from 'zod';

export const updateStoreSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    banner: z.string().url().optional().or(z.literal('')),
    logo: z.string().url().optional().or(z.literal('')),
    description: z.string().min(10).optional(),
    category: z.string().min(2).optional()
  }),
  params: z.object({ id: z.string().optional(), slug: z.string().optional() }).optional(),
  query: z.object({}).optional()
});
