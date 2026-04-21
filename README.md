# LuxeThread - Premium E-Commerce Platform

A modern, full-stack e-commerce website for a clothing brand built with React, Express, and Node.js.

## 🎯 Features

✨ **Frontend Features:**
- ✅ Modern, premium UI with glassmorphism design
- ✅ Responsive design (mobile-first)
- ✅ Dark mode support
- ✅ Hero banner and featured collections
- ✅ Product listing with filters (category, price, search)
- ✅ Smooth animations and transitions
- ✅ Product detail page with image gallery
- ✅ Size and color selection
- ✅ Shopping cart with quantity control
- ✅ Checkout page with form validation
- ✅ Mock payment processing
- ✅ Order success page
- ✅ Loading skeletons
- ✅ Toast notifications
- ✅ Admin panel for product management
- ✅ Search functionality

🛠️ **Backend Features:**
- ✅ Express.js REST API
- ✅ Product management (CRUD operations)
- ✅ User authentication (login/register)
- ✅ Cart management
- ✅ Order creation and tracking
- ✅ Mock payment processing
- ✅ Admin endpoints
- ✅ Product filtering and sorting
- ✅ Error handling and validation

## 📁 Project Structure

```
Clothing_website/
├── frontend/
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Toast.jsx
│   │   │   ├── CategoryCard.jsx
│   │   │   └── ProductSkeleton.jsx
│   │   ├── pages/               # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductsPage.jsx
│   │   │   ├── ProductDetailPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrderSuccessPage.jsx
│   │   │   └── AdminPage.jsx
│   │   ├── context/             # React Context
│   │   │   └── CartContext.jsx
│   │   ├── hooks/               # Custom hooks
│   │   │   ├── useCart.js
│   │   │   ├── useTheme.js
│   │   │   └── useAPI.js
│   │   ├── styles/              # Global styles
│   │   │   └── global.css
│   │   └── App.jsx              # Main app component
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── index.html
│
└── backend/
    ├── src/
    │   ├── server.js            # Main server file
    │   ├── routes/              # API routes
    │   │   ├── products.js
    │   │   ├── users.js
    │   │   ├── cart.js
    │   │   ├── orders.js
    │   │   └── admin.js
    │   ├── controllers/         # Route handlers
    │   │   ├── productController.js
    │   │   ├── userController.js
    │   │   ├── cartController.js
    │   │   ├── orderController.js
    │   │   └── adminController.js
    │   ├── models/              # Data models (if using DB)
    │   └── middleware/          # Express middleware
    ├── data/
    │   └── mockData.js          # Sample product data
    ├── package.json
    ├── .env
    └── .gitignore
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment (`.env` already set):**
   - PORT: 5000
   - NODE_ENV: development

4. **Start the backend server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   Server will run at: `http://localhost:5000`

### Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   Frontend will run at: `http://localhost:5173`

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📚 API Endpoints

### Products
- `GET /products` - Get all products
- `GET /products?category=tops&minPrice=50&maxPrice=150&sort=price-low` - Filter products
- `GET /products/search?q=shirt` - Search products
- `GET /products/:id` - Get single product

### Users
- `POST /users/register` - Register new user
- `POST /users/login` - Login user
- `GET /users/:id` - Get user details

### Cart
- `POST /cart/add` - Add item to cart
- `GET /cart/:userId` - Get user's cart
- `PUT /cart/update/:itemId` - Update cart item quantity
- `DELETE /cart/remove/:itemId` - Remove item from cart

### Orders
- `POST /orders/create` - Create new order
- `GET /orders/:userId` - Get user's orders
- `GET /orders/:userId/:orderId` - Get specific order
- `POST /orders/payment` - Process payment

### Admin
- `POST /admin/products` - Add new product
- `PUT /admin/products/:id` - Update product
- `DELETE /admin/products/:id` - Delete product
- `GET /admin/orders` - Get all orders

## 🎨 Design Features

### Glassmorphism Design
- Soft, frosted glass effect on cards
- Semi-transparent backgrounds with backdrop blur
- Modern, premium aesthetic

### Responsive Layout
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Optimized for all screen sizes

### Color Scheme
- Light mode: Cream background (#F8F7F4), Dark text
- Dark mode: Dark background (#0F0F0F), Light text
- Accent colors: Gray-900, White

### Animations
- Fade-in animations on page load
- Smooth scale transitions on hover
- Slide-in animations for notifications
- Loading skeleton animations

## 💳 Payment Information

### Test Card Details
- **Card Number:** 4111111111111111
- **Expiry:** Any future date (MM/YY)
- **CVV:** Any 3-digit number
- **Success Rate:** 90% (for demo purposes)

### Promo Code
- **Code:** WELCOME10
- **Discount:** 10% off

## 🛍️ Sample Products

The backend includes 10 pre-loaded products:
1. Premium Black T-Shirt - $49.99
2. Elegant White Dress Shirt - $79.99
3. Slim Fit Black Jeans - $89.99
4. Oversized Beige Sweater - $99.99
5. Classic Leather Jacket - $249.99
6. High-Waisted Trousers - $79.99
7. Striped Long Sleeve Shirt - $59.99
8. Minimalist Linen Pants - $69.99
9. Wool Blend Coat - $199.99
10. Denim Jacket - $109.99

## 🎯 Usage Guide

### For Customers
1. **Browse Products:** Visit `/products` to see all items
2. **Filter & Search:** Use filters on the left sidebar
3. **View Details:** Click on any product for details
4. **Add to Cart:** Use quick add or detail page
5. **Manage Cart:** Go to `/cart` to review
6. **Checkout:** Click "Proceed to Checkout"
7. **Enter Details:** Fill shipping and payment info
8. **Confirm Order:** Order success page with order ID

### For Admins
1. **Go to:** `/admin`
2. **Add Products:** Fill the form and click "Add Product"
3. **View Orders:** Switch to "View Orders" tab
4. **Delete Products:** Click "Delete" on any product

## 🌙 Dark Mode

- Toggle dark mode using the moon icon in navbar
- Preference saved to localStorage
- Smooth transition between themes

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔧 Tech Stack

**Frontend:**
- React 18
- React Router v6
- Tailwind CSS
- Vite
- Axios
- Zustand (for state management)

**Backend:**
- Node.js
- Express.js
- UUID (for ID generation)
- CORS support

**Styling:**
- Tailwind CSS
- PostCSS
- Autoprefixer
- Custom animations

## 📝 Notes

- This is a demo application with mock data
- Payment processing is simulated (no real charges)
- Data persists in memory during session
- localStorage used for cart and user preferences
- No database required (using mock JSON data)

## 🐛 Troubleshooting

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check CORS is enabled
- Clear browser cache

### Dark mode not working
- Clear localStorage
- Check browser dev tools for errors

### Products not loading
- Verify backend server is running
- Check API endpoint in browser console
- Ensure correct port numbers

## 📞 Support

For issues or questions, check the browser console for error messages.

## 📄 License

This is a demo project for educational purposes.

## 🎓 Learning Resources

This project demonstrates:
- React hooks (useState, useEffect, useContext)
- React Router navigation
- REST API integration
- Context API for state management
- Tailwind CSS responsive design
- Express.js REST API development
- Form handling and validation
- Mock data management
- Dark mode implementation
- localStorage persistence

---

**Enjoy building with LuxeThread! 🎉**
