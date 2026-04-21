# Backend Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn

## Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   Required packages:
   - express: Web framework
   - cors: Cross-Origin Resource Sharing
   - dotenv: Environment variables
   - uuid: Unique ID generation

## Configuration

The `.env` file is already configured:
```
PORT=5000
NODE_ENV=development
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start at `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/health` - Check if server is running

### Products API (`/products`)
- **GET** `/products` - Get all products with filters
  - Query params: `category`, `minPrice`, `maxPrice`, `sort`
  - Example: `/products?category=tops&minPrice=50&maxPrice=150&sort=price-low`
  
- **GET** `/products/search?q=shirt` - Search products by name or description

- **GET** `/products/:id` - Get single product details

### Users API (`/users`)
- **POST** `/users/register` - Register new user
  - Body: `{ name, email, password }`
  
- **POST** `/users/login` - Login user
  - Body: `{ email, password }`
  
- **GET** `/users/:id` - Get user profile

### Cart API (`/cart`)
- **POST** `/cart/add` - Add item to cart
  - Body: `{ userId, productId, quantity, size, color, price }`
  
- **GET** `/cart/:userId` - Get user's cart
  
- **PUT** `/cart/update/:itemId` - Update item quantity
  - Body: `{ userId, quantity }`
  
- **DELETE** `/cart/remove/:itemId` - Remove item from cart
  - Body: `{ userId }`

### Orders API (`/orders`)
- **POST** `/orders/create` - Create new order
  - Body: `{ userId, items, totalPrice, shippingAddress }`
  
- **GET** `/orders/:userId` - Get user's orders
  
- **GET** `/orders/:userId/:orderId` - Get specific order
  
- **POST** `/orders/payment` - Process payment
  - Body: `{ orderId, cardNumber, expiryDate, cvv }`

### Admin API (`/admin`)
- **POST** `/admin/products` - Add new product
  - Body: `{ name, category, price, description, sizes, colors }`
  
- **PUT** `/admin/products/:id` - Update product
  - Body: `{ name, price, description, inStock }`
  
- **DELETE** `/admin/products/:id` - Delete product
  
- **GET** `/admin/orders` - Get all orders

## Mock Data

Default products are loaded from `data/mockData.js`. They include:
- 10 clothing items
- Various categories: tops, bottoms, outerwear
- Prices ranging from $49.99 to $249.99
- Different sizes and colors for each product

## Project Structure

```
backend/
├── src/
│   ├── server.js                 # Main Express app
│   ├── routes/
│   │   ├── products.js          # Product routes
│   │   ├── users.js             # User routes
│   │   ├── cart.js              # Cart routes
│   │   ├── orders.js            # Order routes
│   │   └── admin.js             # Admin routes
│   ├── controllers/
│   │   ├── productController.js  # Product logic
│   │   ├── userController.js     # User logic
│   │   ├── cartController.js     # Cart logic
│   │   ├── orderController.js    # Order logic
│   │   └── adminController.js    # Admin logic
│   ├── models/
│   └── middleware/
├── data/
│   └── mockData.js              # Sample products & users
├── package.json
├── .env
└── .gitignore
```

## Features

✅ **Product Management**
- List all products with filtering
- Search functionality
- Category filtering
- Price range filtering
- Sorting options (price, rating, newest)

✅ **User Management**
- User registration
- User login
- User profiles

✅ **Shopping Cart**
- Add/remove items
- Update quantities
- Persistent cart per user

✅ **Orders**
- Create orders
- View order history
- Track orders by ID
- Order details retrieval

✅ **Payments**
- Mock payment processing
- Transaction simulation
- Payment status tracking

✅ **Admin Features**
- Add new products
- Edit products
- Delete products
- View all orders

## Data Storage

- **In-memory storage** for cart and orders
- **Mock data** for products and users
- Data persists during the session
- Resets when server restarts

## Error Handling

All endpoints return consistent JSON responses:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## CORS Configuration

CORS is enabled for all origins. Update in `server.js` if needed:
```javascript
app.use(cors())
```

## Logging

Console logs for:
- Server startup message
- API requests (through console logs)
- Errors and exceptions

## Testing

Use any API client like:
- Postman
- Insomnia
- Thunder Client
- VS Code REST Client

Example request:
```
GET http://localhost:5000/products?category=tops&sort=price-low
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill the process
kill -9 <PID>
```

### Dependencies Not Installing
```bash
rm package-lock.json
npm install
```

### CORS Errors
- Ensure backend is running
- Check frontend API base URL matches backend port
- Verify CORS middleware is enabled

## Environment Variables

Currently configured in `.env`:
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)

Add more as needed:
```
DATABASE_URL=your_mongodb_url
JWT_SECRET=your_secret_key
```

## Performance Notes

- Mock data loaded into memory
- No database queries (instant responses)
- Suitable for demonstration/learning
- Ready to integrate with MongoDB or PostgreSQL

## Next Steps

To add real database:
1. Install MongoDB or PostgreSQL driver
2. Replace in-memory storage with DB queries
3. Update models and controllers
4. Add data validation middleware
5. Implement authentication (JWT)

---

For more details, see the main README.md
