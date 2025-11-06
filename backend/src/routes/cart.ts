import { Router } from 'express';
import { CartService } from '../services/cart';
import { addToCartSchema } from '../services/validation';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const userId = req.query.userId as string || 'mock-user';
    const cart = await CartService.getCart(userId);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const userId = req.query.userId as string || 'mock-user';
    const { productId, qty } = addToCartSchema.parse(req.body);
    
    const cart = await CartService.addToCart(userId, productId, qty);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.delete('/:itemId', async (req, res, next) => {
  try {
    const userId = req.query.userId as string || 'mock-user';
    const { itemId } = req.params;
    
    const cart = await CartService.removeFromCart(userId, itemId);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

export default router;