import prisma from '../db/client';
import { CartResponse, CartItemResponse } from '../types';

const TAX_RATE = parseFloat(process.env.TAX_RATE || '0.10');

export class CartService {
  static async getCart(userId: string): Promise<CartResponse> {
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    if (!cart) {
      return { items: [], subtotal: 0, tax: 0, total: 0 };
    }

    const items: CartItemResponse[] = cart.items.map(item => ({
      id: item.id,
      productId: item.productId,
      name: item.name,
      price: parseFloat(item.price.toString()),
      qty: item.qty,
      lineTotal: parseFloat(item.lineTotal.toString())
    }));

    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    return { items, subtotal, tax, total };
  }

  static async addToCart(userId: string, productId: string, qty: number): Promise<CartResponse> {
    const product = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      throw new Error('Product not found');
    }

    await prisma.$transaction(async (tx) => {
      let cart = await tx.cart.findUnique({
        where: { userId }
      });

      if (!cart) {
        cart = await tx.cart.create({
          data: { userId }
        });
      }

      const existingItem = await tx.cartItem.findFirst({
        where: {
          cartId: cart.id,
          productId
        }
      });

      const lineTotal = parseFloat(product.price.toString()) * qty;

      if (existingItem) {
        await tx.cartItem.update({
          where: { id: existingItem.id },
          data: {
            qty,
            lineTotal
          }
        });
      } else {
        await tx.cartItem.create({
          data: {
            cartId: cart.id,
            productId,
            name: product.name,
            price: product.price,
            qty,
            lineTotal
          }
        });
      }
    });

    return this.getCart(userId);
  }

  static async removeFromCart(userId: string, itemId: string): Promise<CartResponse> {
    await prisma.cartItem.deleteMany({
      where: {
        id: itemId,
        cart: { userId }
      }
    });

    return this.getCart(userId);
  }

  static async clearCart(userId: string): Promise<void> {
    await prisma.cartItem.deleteMany({
      where: {
        cart: { userId }
      }
    });
  }
}