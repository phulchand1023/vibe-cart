import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const products = [
  { name: 'Premium T-Shirt', price: 1599, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400' },
  { name: 'Casual Hoodie', price: 2999, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400' },
  { name: 'Wireless Headphones', price: 4999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
  { name: 'Baseball Cap', price: 899, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400' },
  { name: 'Coffee Mug', price: 599, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400' },
  { name: 'Laptop Backpack', price: 2499, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
  { name: 'Smartphone Case', price: 799, image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=400' },
  { name: 'Water Bottle', price: 1299, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400' }
];

async function main() {
  console.log('Seeding database...');
  
  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }
  
  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });