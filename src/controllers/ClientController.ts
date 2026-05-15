// src/controllers/ClientController.ts
import { Request, Response } from 'express';
import * as ProductService from '../services/ProductService';
import * as CategoryService from '../services/CategoryService';
import * as OrderService from '../services/OrderService';

  // Home page
export const home = (req: Request, res: Response) => {
    const categories = CategoryService.getAllCategories();
    const featuredProducts = ProductService.getFeaturedProducts().slice(0, 8);
    
    res.render('client/home', {
      categories,
      featuredProducts,
      user: req.session.user || null,
      cart: req.session.cart || { items: [] }
    });
  }

  // Products list
  export const products = (req: Request, res: Response) => {
    const categoryId = req.query.category ? parseInt(req.query.category as string) : undefined;
    const search = (req.query.search as string) || '';
    
    const categories = CategoryService.getAllCategories();
    const products = ProductService.searchProducts(search, categoryId);
    
    res.render('client/products', {
      products,
      categories,
      categoryId,
      search,
      user: req.session.user || null,
      cart: req.session.cart || { items: [] }
    });
  }

  // Product detail
  export const productDetail = (req: Request, res: Response) => {
    const productId = parseInt(req.params.id as string);
    const product = ProductService.getProductById(productId);
    
    if (!product) {
      return res.status(404).send('Product not found');
    }
    
    res.render('client/product-detail', {
      product,
      user: req.session.user || null,
      cart: req.session.cart || { items: [] }
    });
  }

  // Cart
  export const cart = (req: Request, res: Response) => {
    res.render('client/cart', {
      user: req.session.user || null,
      cart: req.session.cart || { items: [] }
    });
  }

  // Checkout
  export const checkout = (req: Request, res: Response) => {
    if (!req.session.user) {
      return res.redirect('/login');
    }
    res.render('client/checkout', {
      user: req.session.user,
      cart: req.session.cart || { items: [] }
    });
  }

  // Process checkout
  export const processCheckout = (req: Request, res: Response) => {
    const user = req.session.user;
    const cart = req.session.cart;
    
    if (!user) {
      return res.redirect('/login');
    }
    if (!cart || cart.items.length === 0) {
      return res.redirect('/cart');
    }
    
    // Create order
    const orderItems = cart.items.map((item: any) => ({
      productId: item.productId,
      productName: item.productName,
      price: item.price,
      quantity: item.quantity,
      attributes: item.attributes || {},
      subtotal: item.price * item.quantity
    }));
    
    OrderService.createOrder(user.id, user.name, orderItems);
    
    // Clear cart
    req.session.cart = { items: [] };
    
    res.redirect('/orders');
  }

  // Orders
  export const orders = (req: Request, res: Response) => {
    if (!req.session.user) {
      return res.redirect('/login');
    }
    const user = req.session.user;
    const orders = OrderService.getOrdersByCustomer(user.id);
    
    res.render('client/orders', {
      orders,
      user,
      cart: req.session.cart || { items: [] }
    });
  }

  // Wishlist
  export const wishlist = (req: Request, res: Response) => {
    if (!req.session.user) {
      return res.redirect('/login');
    }
    const wishlist = req.session.wishlist || [];
    const products = wishlist
      .map((id: number) => ProductService.getProductById(id))
      .filter((p: any) => p !== undefined);
    
    res.render('client/wishlist', {
      wishlist: products,
      user: req.session.user,
      cart: req.session.cart || { items: [] }
    });
  }

  // Contact
  export const contact = (req: Request, res: Response) => {
    res.render('client/contact', {
      user: req.session.user || null,
      cart: req.session.cart || { items: [] }
    });
  }

  // Terms of Service
  export const terms = (req: Request, res: Response) => {
    res.render('client/terms', {
      user: req.session.user || null,
      cart: req.session.cart || { items: [] }
    });
  }

  // Privacy Policy
  export const privacy = (req: Request, res: Response) => {
    res.render('client/privacy', {
      user: req.session.user || null,
      cart: req.session.cart || { items: [] }
    });
  }

  // Refund Policy
  export const refund = (req: Request, res: Response) => {
    res.render('client/refund', {
      user: req.session.user || null,
      cart: req.session.cart || { items: [] }
    });
  }
