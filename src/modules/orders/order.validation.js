import { z } from 'zod';

export const checkoutSchema = z.object({
  body: z.object({
    shippingAddress: z.object({
      fullName: z.string().min(2),
      phone: z.string().min(6),
      line1: z.string().min(2),
      line2: z.string().optional(),
      city: z.string().min(2),
      state: z.string().min(2),
      pincode: z.string().min(3),
      country: z.string().min(2)
    })
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const updateOrderStatusSchema = z.object({
  body: z.object({
    status: z.enum(['placed', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'])
  }),
  params: z.object({ id: z.string() }),
  query: z.object({}).optional()
});
