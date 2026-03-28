import { z } from 'zod';

export const createCustomRequestSchema = z.object({
  body: z.object({
    storeId: z.string(),
    title: z.string().min(2),
    description: z.string().min(10),
    personalizationText: z.string().optional(),
    budget: z.number().min(0).optional(),
    expectedDate: z.string().optional(),
    referenceImage: z.string().optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const quoteCustomRequestSchema = z.object({
  body: z.object({
    quotedPrice: z.number().min(0),
    quoteNotes: z.string().min(2)
  }),
  params: z.object({ id: z.string() }),
  query: z.object({}).optional()
});

export const statusCustomRequestSchema = z.object({
  body: z.object({
    status: z.enum(['new', 'quoted', 'accepted', 'in_progress', 'completed', 'rejected'])
  }),
  params: z.object({ id: z.string() }),
  query: z.object({}).optional()
});
