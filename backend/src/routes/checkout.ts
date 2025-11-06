import { Router } from 'express';
import prisma from '../db/client';
import { CartService } from '../services/cart';
import { checkoutSchema } from '../services/validation';
import { ReceiptResponse } from '../types';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const userId = req.query.userId as string || 'mock-user';
    const { customer } = checkoutSchema.parse(req.body);

    const cart = await CartService.getCart(userId);
    
    if (cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const receipt = await prisma.receipt.create({
      data: {
        userId,
        itemsJson: JSON.parse(JSON.stringify(cart.items)),
        subtotal: cart.subtotal,
        tax: cart.tax,
        total: cart.total,
        customerName: customer.name,
        customerEmail: customer.email
      }
    });

    await CartService.clearCart(userId);

    const response: ReceiptResponse = {
      id: receipt.id,
      userId: receipt.userId,
      items: cart.items,
      subtotal: parseFloat(receipt.subtotal.toString()),
      tax: parseFloat(receipt.tax.toString()),
      total: parseFloat(receipt.total.toString()),
      customerName: receipt.customerName,
      customerEmail: receipt.customerEmail,
      timestamp: receipt.timestamp.toISOString()
    };

    res.json({ receipt: response });
  } catch (error) {
    next(error);
  }
});

export default router;