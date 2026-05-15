# Game Store - Online Webstore

A full-featured online game store for buying game accounts, inspired by kapi.shop.

## Team Members
- [Name] - [Student ID] - Role: UI
- [Name] - [Student ID] - Role: API
- [Name] - [Student ID] - Role: Admin

## Features

### Customer Features
- Browse game accounts by category
- Search and filter products
- View product details with server regions
- Add to cart with attributes (server selection)
- Checkout and create orders
- View order history
- Wishlist functionality (optional feature)
- Contact page with map

### Admin Features
- Admin login
- Product CRUD (Create, Read, Update, Delete)
- View and manage orders
- Update order status (PAID → SHIPPED)

## Tech Stack
- Backend: Express.js + TypeScript
- Frontend: EJS templates
- Storage: JSON files
- Styling: Tailwind CSS

## Installation

```bash
npm install
```

## Running the Application

**Quick Start (Windows):**
```bash
start.bat
```

**Or manually:**

1. Build the project:
```bash
npm run build
```

2. Start the server:
```bash
npm start
```

3. Open your browser and navigate to:
   - **Main website:** http://localhost:3000

## Project Structure

```
├── data/              # JSON data storage
├── src/
│   ├── app.ts        # Main application entry
│   ├── controllers/  # Request handlers (Admin role)
│   ├── services/     # Business logic (API role)
│   ├── models/       # Data models (API role)
│   └── routes/       # Route definitions (Admin role)
├── views/
│   ├── client/       # Customer pages (UI role)
│   ├── admin/        # Admin pages (Admin role)
│   └── partials/     # Shared components
└── public/
    ├── css/
    │   ├── client/   # Client styles (UI role)
    │   └── admin/    # Admin styles (Admin role)
    └── images/

```

## Default Credentials

### Admin Login
- Username: admin
- Password: admin123

### Test Customers
- customer1 (Customer 1)
- customer2 (Customer 2)
- customer3 (Customer 3)

## API Endpoints

See API documentation in the SE documents.

## License
MIT
