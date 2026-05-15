// src/app.ts
import express, { Request, Response, NextFunction } from 'express';
import session from 'express-session';
import path from 'path';
import * as ClientController from './controllers/ClientController';
import * as AdminController from './controllers/AdminController';
import * as ApiController from './controllers/ApiController';
import { login, loginPage, logout, adminLoginPage, adminLogin, registerPage, register } from './controllers/LoginController';

const app = express();
const PORT = process.env.PORT || 3000;

// Session configuration
declare module 'express-session' {
  interface SessionData {
    user?: any;
    admin?: any;
    cart?: any;
    wishlist?: number[];
  }
}

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));
app.use(session({
  secret: 'gamestore-secret-key-2026',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Admin authentication middleware
const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session.admin) {
    if (req.path.includes('/api/')) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    return res.redirect('/admin/login');
  }
  next();
};

// CLIENT ROUTES
app.get('/', ClientController.home);
app.get('/products', ClientController.products);
app.get('/products/:id', ClientController.productDetail);
app.get('/cart', ClientController.cart);
app.get('/checkout', ClientController.checkout);
app.post('/checkout', ClientController.processCheckout);
app.get('/orders', ClientController.orders);
app.get('/wishlist', ClientController.wishlist);
app.get('/contact', ClientController.contact);
app.get('/terms', ClientController.terms);
app.get('/privacy', ClientController.privacy);
app.get('/refund', ClientController.refund);
app.get('/logout', logout);

// LOGIN ROUTES
app.get('/login', loginPage);
app.post('/login', login);
app.get('/register', registerPage);
app.post('/register', register);


// API ROUTES
app.post('/api/cart/add', ApiController.addToCart);
app.post('/api/cart/update', ApiController.updateCart);
app.post('/api/cart/remove', ApiController.removeFromCart);
app.post('/api/wishlist/toggle', ApiController.toggleWishlist);

// ADMIN ROUTES
app.get('/admin/login', adminLoginPage);
app.post('/admin/login', adminLogin);
app.get('/admin/logout', logout);

// Protected admin routes
app.get('/admin', requireAdmin, (req, res) => res.redirect('/admin/dashboard'));
app.get('/admin/dashboard', requireAdmin, AdminController.dashboard);
app.get('/admin/products', requireAdmin, AdminController.products);
app.get('/admin/products/add', requireAdmin, AdminController.addProductPage);
app.post('/admin/products/add', requireAdmin, AdminController.addProduct);
app.get('/admin/products/edit/:id', requireAdmin, AdminController.editProductPage);
app.post('/admin/products/edit/:id', requireAdmin, AdminController.editProduct);
app.delete('/admin/api/products/:id', requireAdmin, AdminController.deleteProduct);
app.get('/admin/orders', requireAdmin, AdminController.orders);
app.put('/admin/api/orders/:id/status', requireAdmin, AdminController.updateOrderStatus);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).send('Page not found');
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`   Username: admin`);
  console.log(`   Password: admin123`);
});
