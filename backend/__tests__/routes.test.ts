import request from 'supertest';
import app from '../src/app';

// Mock Prisma
jest.mock('../src/db/client', () => ({
  product: {
    findMany: jest.fn(),
  },
  cart: {
    findUnique: jest.fn(),
    create: jest.fn(),
  },
  cartItem: {
    findFirst: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  },
  $transaction: jest.fn(),
}));

describe('API Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/products', () => {
    it('should return products list', async () => {
      const prisma = require('../src/db/client');
      const mockProducts = [
        {
          id: '1',
          name: 'Test Product',
          price: { toString: () => '10.00' },
          image: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      
      prisma.product.findMany.mockResolvedValue(mockProducts);

      const response = await request(app)
        .get('/api/products')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].name).toBe('Test Product');
      expect(response.body[0].price).toBe(10);
    });
  });

  describe('POST /api/cart', () => {
    it('should add item to cart', async () => {
      const prisma = require('../src/db/client');
      const mockProduct = {
        id: 'p1',
        name: 'Test Product',
        price: { toString: () => '10.00' },
      };
      
      prisma.product.findUnique.mockResolvedValue(mockProduct);
      prisma.$transaction.mockImplementation(async (callback) => {
        return callback({
          cart: {
            findUnique: jest.fn().mockResolvedValue({ id: 'c1', userId: 'mock-user' }),
            create: jest.fn(),
          },
          cartItem: {
            findFirst: jest.fn().mockResolvedValue(null),
            create: jest.fn(),
            update: jest.fn(),
          },
        });
      });
      
      // Mock getCart response
      prisma.cart.findUnique.mockResolvedValue({
        items: [{
          id: 'i1',
          productId: 'p1',
          name: 'Test Product',
          price: { toString: () => '10.00' },
          qty: 2,
          lineTotal: { toString: () => '20.00' },
        }],
      });

      const response = await request(app)
        .post('/api/cart?userId=mock-user')
        .send({ productId: 'p1', qty: 2 })
        .expect(200);

      expect(response.body.items).toHaveLength(1);
      expect(response.body.subtotal).toBe(20);
    });

    it('should return 400 for invalid request', async () => {
      await request(app)
        .post('/api/cart')
        .send({ productId: 'invalid', qty: 0 })
        .expect(400);
    });
  });
});