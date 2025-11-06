import { Router } from 'express';
import prisma from '../db/client';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'asc' }
    });

    const formattedProducts = products.map(product => ({
      ...product,
      price: parseFloat(product.price.toString())
    }));

    res.json(formattedProducts);
  } catch (error) {
    next(error);
  }
});

export default router;