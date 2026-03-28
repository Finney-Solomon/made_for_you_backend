import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    storeId: z.string(),
    title: z.string().min(2),
    description: z.string().min(10),
    price: z.number().min(0),
    compareAtPrice: z.number().min(0).optional(),
    images: z.array(z.string()).default([]),
    stock: z.number().int().min(0).default(0),
    category: z.string().min(2),
    customizationEnabled: z.boolean().default(false)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const updateProductSchema = z.object({
  body: z.object({
    title: z.string().min(2).optional(),
    description: z.string().min(10).optional(),
    price: z.number().min(0).optional(),
    stock: z.number().int().min(0).optional(),
    category: z.string().min(2).optional(),
    customizationEnabled: z.boolean().optional(),
    status: z.enum(['draft', 'active', 'archived']).optional()
  }),
  params: z.object({ id: z.string() }),
  query: z.object({}).optional()
});
