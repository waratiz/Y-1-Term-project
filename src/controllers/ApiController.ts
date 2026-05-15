// src/controllers/ApiController.ts
import { Request, Response } from 'express';
import * as ProductService from '../services/ProductService';
import { CartItem } from '../models/Cart';

  // Add to cart
  export const addToCart = (req: Request, res: Response) => {
    const { productId, quantity, attributes } = req.body;
    
    const product = ProductService.getProductById(productId);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    if (product.stock !== 'in-stock') {
      return res.status(400).json({ message: 'Product is out of stock' });
    }
    
    // Initialize cart if not exists
    if (!req.session.cart) {
      req.session.cart = { items: [] };
    }
    
    // Check if product with same attributes exists
    const existingIndex = req.session.cart.items.findIndex((item: CartItem) => 
      item.productId === productId && 
      JSON.stringify(item.attributes) === JSON.stringify(attributes)
    );
    
    if (existingIndex >= 0) {
      req.session.cart.items[existingIndex].quantity += quantity;
    } else {
      const cartItem: CartItem = {
        productId,
        productName: product.name,
        price: product.price,
        quantity,
        attributes,
        imageUrl: product.imageUrl
      };
      req.session.cart.items.push(cartItem);
    }
    
    res.json({ success: true, cart: req.session.cart });
  }

  // Update cart
  export const updateCart = (req: Request, res: Response) => {
    const { index, action } = req.body;
    
    if (!req.session.cart || !req.session.cart.items[index]) {
      return res.status(400).json({ message: 'Invalid cart item' });
    }
    
    if (action === 'increase') {
      req.session.cart.items[index].quantity += 1;
    } else if (action === 'decrease') {
      req.session.cart.items[index].quantity -= 1;
      if (req.session.cart.items[index].quantity <= 0) {
        req.session.cart.items.splice(index, 1);
      }
    }
    
    res.json({ success: true, cart: req.session.cart });
  }

  // Remove from cart
  export const removeFromCart = (req: Request, res: Response) => {
    const { index } = req.body;
    
    if (!req.session.cart || !req.session.cart.items[index]) {
      return res.status(400).json({ message: 'Invalid cart item' });
    }
    
    req.session.cart.items.splice(index, 1);
    
    res.json({ success: true, cart: req.session.cart });
  }

  // Toggle wishlist
  export const toggleWishlist = (req: Request, res: Response) => {
    const { productId } = req.body;
    
    if (!req.session.wishlist) {
      req.session.wishlist = [];
    }
    
    const index = req.session.wishlist.indexOf(productId);
    
    if (index >= 0) {
      req.session.wishlist.splice(index, 1);
      res.json({ success: true, added: false });
    } else {
      req.session.wishlist.push(productId);
      res.json({ success: true, added: true });
    }
  }

