# Frontend Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Backend server running (see backend SETUP.md)

## Installation

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   Key packages:
   - react & react-dom: UI framework
   - react-router-dom: Routing
   - axios: HTTP client
   - tailwindcss: CSS framework
   - vite: Build tool

## Configuration

### API Configuration
The frontend is configured to connect to backend at `http://localhost:5000`

In `vite.config.js`, the proxy is set:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, '')
  }
}
```

API calls use base URL: `http://localhost:5000`

## Running the Application

### Development Mode
```bash
npm run dev
```
Frontend will be available at: `http://localhost:5173`

### Production Build
```bash
npm run build
```
Creates optimized build in `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/              # Reusable components
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Footer.jsx          # Footer
│   │   ├── ProductCard.jsx     # Product display card
│   │   ├── ProductSkeleton.jsx # Loading skeleton
│   │   ├── CategoryCard.jsx    # Category display
│   │   └── Toast.jsx           # Notifications
│   │
│   ├── pages/                   # Page components
│   │   ├── HomePage.jsx        # Landing page
│   │   ├── ProductsPage.jsx    # Products listing
│   │   ├── ProductDetailPage.jsx # Product details
│   │   ├── CartPage.jsx        # Shopping cart
│   │   ├── CheckoutPage.jsx    # Checkout
│   │   ├── OrderSuccessPage.jsx # Order confirmation
│   │   └── AdminPage.jsx       # Admin panel
│   │
│   ├── context/                 # React Context
│   │   └── CartContext.jsx     # Cart state management
│   │
│   ├── hooks/                   # Custom hooks
│   │   ├── useCart.js          # Cart hook
│   │   ├── useTheme.js         # Theme hook
│   │   └── useAPI.js           # API hook
│   │
│   ├── styles/
│   │   └── global.css          # Global styles & animations
│   │
│   ├── App.jsx                 # Main app component
│   └── main.jsx                # Entry point
│
├── index.html                   # HTML template
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

## Features

### ✨ User Interface
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Dark Mode**: Toggle with moon icon in navbar
- **Glassmorphism**: Modern frosted glass UI effects
- **Smooth Animations**: Fade-in, slide-in, hover transitions
- **Loading Skeletons**: Visual feedback while loading

### 🛍️ Shopping Features
- **Product Listing**: Browse with filters and search
- **Filters**: Category, price range, sorting
- **Search**: Real-time product search
- **Product Details**: Image gallery, specifications
- **Size/Color Selection**: Multiple options per product
- **Add to Cart**: Quick add with options
- **Shopping Cart**: View, edit quantities, remove items
- **Wishlist UI**: Ready (not implemented)

### 💳 Checkout
- **Cart Review**: See all items before checkout
- **Promo Codes**: Test with "WELCOME10" (10% off)
- **Shipping Form**: Address collection
- **Payment Form**: Card details entry
- **Order Confirmation**: Success page with order ID

### 👤 User Features
- **User Profile**: Name display in navbar
- **Login/Register UI**: Authentication ready
- **Logout**: Clear user session
- **LocalStorage**: Persist cart and preferences

### 🛠️ Admin Panel
- **Product Management**: Add new products
- **Edit Products**: Update existing products
- **Delete Products**: Remove products
- **Orders View**: Access orders tab

### 🌙 Dark Mode
- Manual toggle
- System preference detection possible
- Smooth transitions
- Persistent preference

## Usage

### For Customers

1. **Home Page**
   - View hero banner
   - See featured collections
   - Quick access to shop

2. **Shopping**
   - Go to /products
   - Use sidebar filters
   - Search for specific items
   - Click product for details

3. **Product Details**
   - View image gallery
   - Read specifications
   - Select size and color
   - Choose quantity
   - Add to cart

4. **Cart Management**
   - Review items at /cart
   - Adjust quantities
   - Apply promo codes
   - View order summary

5. **Checkout**
   - Enter shipping address
   - Fill billing information
   - Enter card details (test card: 4111111111111111)
   - Confirm order

6. **Order Confirmation**
   - View order ID
   - See order details
   - Print or save confirmation

### For Admins

1. **Navigate to Admin Panel**
   - Click "Admin" in navbar
   - Or go to /admin

2. **Manage Products**
   - Click "Manage Products" tab
   - Fill product form
   - Submit to add product

3. **Delete Products**
   - Click "Delete" button on any product

4. **View Orders**
   - Click "View Orders" tab
   - See all customer orders

## Components

### Navbar
- Logo and branding
- Navigation links
- Dark mode toggle
- User profile
- Cart icon with count
- Mobile menu

### ProductCard
- Product image
- Product name
- Price
- Rating and reviews
- Quick add button
- Bestseller badge

### CategoryCard
- Category image
- Category name
- Hover effects

### Toast
- Success/Error notifications
- Auto-dismiss
- Positioned at bottom-right

## Custom Hooks

### useCart()
```javascript
const { cart, addToCart, removeFromCart, updateQuantity, 
        getTotalPrice, user, setLoginUser, logout } = useCart()
```

### useTheme()
```javascript
const { theme, toggleTheme } = useTheme()
```

### useAPI()
```javascript
const { response, loading, error, execute } = useAPI(url, method, data)
```

## State Management

### Cart Context
Manages:
- Cart items (with sizes, colors, quantities)
- User information
- Cart total calculation
- Add/remove operations

Data persisted in localStorage:
- `cart`: Cart items
- `user`: User information
- `theme`: Light/dark mode preference

## Tailwind CSS

### Custom Configuration
- Colors: cream (#F8F7F4), dark-bg (#0F0F0F)
- Custom animations: fadeIn, slideIn
- Responsive breakpoints: sm, md, lg, xl

### Utility Classes
- `.glass` - Glassmorphism effect
- `.shadow-soft` - Soft shadow
- `.product-card` - Product styling

## API Integration

All API calls use axios:
```javascript
axios.get('http://localhost:5000/products')
```

### Endpoints Used
- GET `/products` - List products
- GET `/products/:id` - Product details
- GET `/products/search?q=query` - Search
- POST `/users/register` - Registration
- POST `/users/login` - Login
- POST `/cart/add` - Add to cart
- GET `/cart/:userId` - Get cart
- POST `/orders/create` - Create order
- POST `/orders/payment` - Process payment

## Testing Guide

### Test User Flow
1. Browse products on /products
2. Use filters to narrow down
3. Click a product to view details
4. Select size and color
5. Add to cart
6. Go to /cart
7. Apply promo code "WELCOME10"
8. Proceed to checkout
9. Enter test details:
   - Name: Any name
   - Email: Any email
   - Address: Any address
   - Card: 4111111111111111
   - Expiry: 12/25
   - CVV: 123
10. Confirm order
11. View order success page

### Test Admin Flow
1. Go to /admin
2. Fill product form:
   - Name: New Product
   - Category: tops
   - Price: 99.99
   - Description: Test description
3. Click "Add Product"
4. See product in list
5. Click "Delete" to remove

## Troubleshooting

### Products Not Loading
- Check backend is running on port 5000
- Open browser console for errors
- Verify API URL in network tab

### Cart Not Persisting
- Clear browser cache
- Check localStorage is enabled
- Verify CartContext is working

### Dark Mode Not Working
- Clear localStorage
- Refresh page
- Check browser dev tools

### Routing Issues
- Verify React Router setup
- Check page paths match route definitions
- Clear browser cache

### Build Issues
```bash
# Clear dependencies and reinstall
rm node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf dist
npm run build
```

## Performance Tips

- Images load from Unsplash (external)
- Lazy load components with React.lazy() if needed
- Optimize bundle size with code splitting
- Use React DevTools for debugging

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Environment Variables (Optional)

Create `.env.local` if needed:
```
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=LuxeThread
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

## Development Tools

### Recommended VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier
- REST Client

### Browser DevTools
- React DevTools
- Redux DevTools (if using Redux later)
- Network tab for API debugging

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
- Connect GitHub repo
- Set build command: `npm run build`
- Set publish directory: `dist`

## Next Steps

### Enhancements
1. Add real authentication with JWT
2. Integrate with MongoDB
3. Add product reviews/ratings
4. Implement wishlist
5. Add order tracking
6. Email notifications
7. Payment gateway integration (Stripe/PayPal)
8. Image upload functionality
9. User account dashboard
10. Inventory management

### Performance
1. Image optimization
2. Code splitting
3. Lazy loading routes
4. Service workers
5. Caching strategies

---

For more details, see the main README.md
