# Vibe Cart - E-commerce Cart Experience

A full-stack cart application with React frontend and Node.js/Express backend using PostgreSQL and Prisma ORM.

## Features

- **Product Catalog**: Responsive grid with real product images from Unsplash
- **Real-time Search**: Filter products as you type in the navbar
- **Cart Management**: Add/remove/update quantities with live totals
- **Tax Calculation**: Automatic 10% tax calculation in INR currency
- **Order Confirmation**: Professional checkout with detailed receipt modal
- **Delivery Estimation**: 3-day delivery timeline with order tracking info
- **Accessible UI**: WCAG compliant with keyboard navigation
- **PostgreSQL Database**: Robust data persistence with Prisma ORM

## Tech Stack

- **Frontend**: React (Vite), React Router, Context API + useReducer, Tailwind CSS
- **Backend**: Node.js, Express, Prisma ORM, Zod validation
- **Database**: PostgreSQL with UUID primary keys
- **Testing**: Jest, React Testing Library, Supertest

## Project Structure

```
root/
├── README.md
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── index.ts
│   │   ├── app.ts
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── db/
│   ├── package.json
│   ├── docker-compose.yml
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   ├── pages/
    │   ├── components/
    │   ├── state/
    │   └── api/
    └── package.json
```

## Quick Start

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Copy and configure environment file:
```bash
cp .env.example .env
```
**Update `.env` with your PostgreSQL credentials:**
```
DATABASE_URL="postgresql://username:password@localhost:5432/vibe_cart"
PORT=4000
TAX_RATE=0.10
```

4. Setup PostgreSQL database:
   - **Option 1**: Install PostgreSQL locally and create `vibe_cart` database
   - **Option 2**: Use Docker: `docker run --name postgres-local -e POSTGRES_PASSWORD=password -e POSTGRES_DB=vibe_cart -p 5432:5432 -d postgres:15`

5. Generate Prisma client and run migrations:
```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

6. Start development server:
```bash
npm run dev
```

Backend will run on http://localhost:4000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## API Endpoints

### Products
- `GET /api/products` - List all products with Unsplash images

### Cart
- `GET /api/cart?userId=mock-user` - Get user's cart with totals
- `POST /api/cart?userId=mock-user` - Add/update item in cart
  ```json
  {
    "productId": "uuid",
    "qty": 2
  }
  ```
- `DELETE /api/cart/:itemId?userId=mock-user` - Remove item from cart

### Checkout
- `POST /api/checkout?userId=mock-user` - Process checkout and generate receipt
  ```json
  {
    "customer": {
      "name": "Phu",
      "email": "john@example.com"
    }
  }
  ```
  **Response:**
  ```json
  {
    "receipt": {
      "id": "uuid",
      "customerName": "John Doe",
      "customerEmail": "john@example.com",
      "items": [...],
      "subtotal": 2999,
      "tax": 299.9,
      "total": 3298.9,
      "timestamp": "2025-11-06T07:33:48.774Z"
    }
  }
  ```

### Health
- `GET /api/health` - Database connectivity check

## State Management

Using React Context API with useReducer for centralized state management. This approach was chosen over Redux Toolkit for:
- Simpler setup for small-medium applications
- Built-in React solution, no additional dependencies
- Sufficient for cart state management needs
- Easy to understand and maintain

## Database Design

### Models
- **Product**: Product catalog with Unsplash images and INR pricing
- **Cart**: User's shopping cart (one per user)
- **CartItem**: Individual items with quantity, denormalized product data
- **Receipt**: Order history with complete item snapshots

### Key Decisions
- **UUIDs**: All primary keys for better scalability
- **Denormalization**: Cart items store product name/price snapshots for historical accuracy
- **Decimal Type**: Currency fields use Decimal to avoid floating-point precision issues
- **Cascade Delete**: Cart items automatically deleted when cart is removed
- **JSON Storage**: Receipt items stored as JSON for flexible order history
- **Transactional**: Cart operations use database transactions for consistency

## Currency & Tax

- **Currency**: Indian Rupees (₹) with proper formatting
- **Tax Rate**: Configurable via `TAX_RATE` environment variable (default: 10%)
- **Calculation**: `tax = subtotal * TAX_RATE`, `total = subtotal + tax`
- **Precision**: Uses Decimal type in database for accurate currency calculations

## Testing

Run tests:
```bash
# Backend tests
cd backend && npm test

# Frontend tests  
cd frontend && npm test
```

## Key Features Showcase

### 🔍 Real-time Search
- Type in the navbar search to filter products instantly
- No page refresh required, results update as you type
- Search works across product names

### 🛒 Smart Cart Management
- Add products with quantity selection (1-5)
- Update quantities with +/- buttons in cart
- Remove items with delete button
- Real-time total calculation with tax
- Cart count badge in header

### ✅ Professional Checkout
- Form validation for name and email
- Order confirmation modal with:
  - Complete order details and customer info
  - Itemized list with quantities and prices
  - Tax breakdown and total in INR
  - Estimated delivery date (3 days)
  - Order ID for tracking

### 📱 Responsive Design
- Mobile-first approach with Tailwind CSS
- Accessible UI with proper ARIA labels
- Keyboard navigation support
- Loading states and error handling

## Screenshots

### Products Page with Search
![Products Page](./screenshots/products.png)
*Real product images from Unsplash with INR pricing*

### Cart Management
![Cart Page](./screenshots/cart.png)
*Quantity controls and real-time totals*

### Order Confirmation
![Checkout](./screenshots/checkout.png)
*Professional receipt modal with delivery estimation*

## Development Scripts

### Backend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database with sample data
- `npm run db:reset` - Reset database

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Environment Variables

### Backend (.env)
```bash
# Database connection
DATABASE_URL="postgresql://username:password@localhost:5432/vibe_cart?schema=public"

# Server configuration
PORT=4000

# Business logic
TAX_RATE=0.10  # 10% tax rate
```

### Frontend
No environment variables required. API base URL is configured in `src/api/client.ts`.

## Production Considerations

### Security
- Add authentication and user management
- Implement rate limiting and CORS properly
- Use environment-specific database credentials
- Add input sanitization and SQL injection protection

### Performance
- Add database indexing for search queries
- Implement caching for product catalog
- Add image optimization and CDN
- Use connection pooling for database

### Monitoring
- Add logging with structured format
- Implement health checks and metrics
- Add error tracking (e.g., Sentry)
- Monitor database performance

### Deployment
- Use Docker containers for consistent deployment
- Set up CI/CD pipeline
- Configure environment-specific settings
- Add database migrations in production

## License

MIT