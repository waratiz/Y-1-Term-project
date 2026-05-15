# Quick Start Guide

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - Customer website: http://localhost:3000
   - Admin panel: http://localhost:3000/admin

## Default Login Credentials

### Admin Panel
- URL: http://localhost:3000/admin/login
- Username: `admin`
- Password: `admin123`

### Customer Login
- URL: http://localhost:3000/login
- Select from available test users (no password required)

## Project Features

### Customer Features (C0-C6)
✅ **C0. Customer Identity** - Select user from seed users (Option A)
✅ **C1. Navigation Bar** - Home, Products, Cart, Orders, Contact
✅ **C2. Homepage** - Featured products, categories, search/filter
✅ **C3. Products**
   - 4 categories (Mobile, PC, RPG, Action Games)
   - 20 products (5 per category)
   - Filter by category and search by name
   - Product detail with attributes (Server/Region selection)
   - Add to cart with quantity
✅ **C4. Cart** - View items, update quantity, remove items
✅ **C4. Checkout** - Create order (simulated payment)
✅ **C5. Orders** - View order history
✅ **C6. Contact** - Address with embedded Google Maps

### Admin Features (A1-A3)
✅ **A1. Admin Login** - Simple hardcoded credentials
✅ **A2. Product Management (CRUD)**
   - View all products with category filter
   - Sort by name/price/ID
   - Add new products with attributes
   - Edit existing products
   - Delete products
✅ **A3. Order Management**
   - View all orders
   - Filter by status (PAID/SHIPPED/COMPLETED)
   - Update order status: PAID → SHIPPED → COMPLETED

### Optional Feature (Bonus)
✅ **Wishlist** - Save favorite products

## Technology Stack
- **Backend:** Node.js + Express.js + TypeScript
- **Frontend:** EJS Templates + Tailwind CSS
- **Storage:** JSON Files
- **Architecture:** MVC Pattern

## Project Structure
```
TermProject/
├── data/                    # JSON data files
│   ├── users.json
│   ├── categories.json
│   ├── products.json
│   └── orders.json
├── src/
│   ├── app.ts              # Main application
│   ├── controllers/        # Request handlers
│   │   ├── ClientController.ts
│   │   ├── AdminController.ts
│   │   └── ApiController.ts
│   ├── services/           # Business logic
│   │   ├── UserService.ts
│   │   ├── CategoryService.ts
│   │   ├── ProductService.ts
│   │   └── OrderService.ts
│   └── models/             # Data models
│       ├── User.ts
│       ├── Category.ts
│       ├── Product.ts
│       ├── Order.ts
│       └── Cart.ts
├── views/
│   ├── client/             # Customer pages
│   │   ├── home.ejs
│   │   ├── products.ejs
│   │   ├── product-detail.ejs
│   │   ├── cart.ejs
│   │   ├── checkout.ejs
│   │   ├── orders.ejs
│   │   ├── wishlist.ejs
│   │   ├── contact.ejs
│   │   └── login.ejs
│   ├── admin/              # Admin pages
│   │   ├── login.ejs
│   │   ├── dashboard.ejs
│   │   ├── products.ejs
│   │   ├── product-form.ejs
│   │   └── orders.ejs
│   └── partials/           # Shared components
│       ├── header.ejs
│       ├── footer.ejs
│       ├── admin-header.ejs
│       └── admin-footer.ejs
└── public/
    └── css/
        ├── client/
        │   └── styles.css
        └── admin/
            └── styles.css
```

## Testing the Application

### Customer Flow
1. Go to http://localhost:3000
2. Click "Select User" → Choose "Customer 1"
3. Browse products or use search/filter
4. Click on a product → Select attributes (Server) → Add to cart
5. Go to Cart → Update quantities if needed
6. Proceed to Checkout → Place Order
7. View Orders to see order history
8. Try Wishlist feature (heart icon on products)

### Admin Flow
1. Go to http://localhost:3000/admin
2. Login with admin/admin123
3. View Dashboard with statistics
4. Go to Products:
   - Add new product
   - Edit existing product
   - Delete product
   - Filter by category
   - Sort products
5. Go to Orders:
   - View all orders
   - Update status from PAID → SHIPPED → COMPLETED
   - Filter by status

## Team Collaboration

This project follows the role-based ownership structure:

- **UI Role:** Owns `views/client/*`, `public/css/client/*`
- **API Role:** Owns `src/services/*`, `src/models/*`, `data/*`
- **Admin Role:** Owns `src/controllers/*`, `views/admin/*`, `public/css/admin/*`

## API Endpoints

### Customer API
- `POST /api/cart/add` - Add product to cart
- `POST /api/cart/update` - Update cart item quantity
- `POST /api/cart/remove` - Remove item from cart
- `POST /api/wishlist/toggle` - Add/remove from wishlist

### Admin API
- `DELETE /admin/api/products/:id` - Delete product
- `PUT /admin/api/orders/:id/status` - Update order status

## Notes

- This is a demo project for educational purposes
- No real payment processing is implemented
- Session data is stored in memory (not persistent after restart)
- For production, consider using a real database (MySQL/PostgreSQL/MongoDB)

## Support

For issues or questions, please check:
- Project requirements document
- Code comments
- Team members via members.txt

---
**GameStore** - Term Project 2026
