import { z } from 'zod';

export const addToCartSchema = z.object({
  productId: z.string().uuid(),
  qty: z.number().int().min(1)
});

export const checkoutSchema = z.object({
  customer: z.object({
    name: z.string().min(1),
    email: z.string().email()
  })
});