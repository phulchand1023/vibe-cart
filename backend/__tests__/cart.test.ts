import { CartService } from '../src/services/cart';

// Mock Prisma
jest.mock('../src/db/client', () => ({
  cart: {
    findUnique: jest.fn(),
    create: jest.fn(),
  },
  product: {
    findUnique: jest.fn(),
  },
  cartItem: {
    findFirst: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    deleteMany: jest.fn(),
  },
  $transaction: jest.fn(),
}));

describe('CartService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCart', () => {
    it('should return empty cart for new user', async () => {
      const prisma = require('../src/db/client');
      prisma.cart.findUnique.mockResolvedValue(null);

      const result = await CartService.getCart('test-user');

      expect(result).toEqual({
        items: [],
        subtotal: 0,
        tax: 0,
        total: 0,
      });
    });

    it('should calculate totals correctly', async () => {
      const prisma = require('../src/db/client');
      const mockCart = {
        items: [
          {
            id: '1',
            productId: 'p1',
            name: 'Test Product',
            price: { toString: () => '10.00' },
            qty: 2,
            lineTotal: { toString: () => '20.00' },
          },
        ],
      };
      
      prisma.cart.findUnique.mockResolvedValue(mockCart);

      const result = await CartService.getCart('test-user');

      expect(result.subtotal).toBe(20);
      expect(result.tax).toBe(2); // 10% of 20
      expect(result.total).toBe(22);
    });
  });
});