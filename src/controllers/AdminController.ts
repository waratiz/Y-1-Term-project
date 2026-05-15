// src/controllers/AdminController.ts
import { Request, Response } from 'express';
import * as ProductService from '../services/ProductService';
import * as CategoryService from '../services/CategoryService';
import * as OrderService from '../services/OrderService';

  // Dashboard
  export const dashboard =(req: Request, res: Response) => {
    const products = ProductService.getAllProducts();
    const orders = OrderService.getAllOrders();
    const categories = CategoryService.getAllCategories();
    
    const stats = {
      totalProducts: products.length,
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
      pendingOrders: orders.filter(o => o.status === 'PAID').length
    };
    
    const recentOrders = orders
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
    
    const categoriesWithCount = categories.map(cat => ({
      ...cat,
      count: products.filter(p => p.categoryId === cat.id).length
    }));
    
    res.render('admin/dashboard', {
      stats,
      recentOrders,
      categories: categoriesWithCount
    });
  }

  // Products page
  export const products = (req: Request, res: Response) => {
    const categoryId = req.query.category ? parseInt(req.query.category as string) : undefined;
    let products = categoryId 
      ? ProductService.getProductsByCategory(categoryId)
      : ProductService.getAllProducts();
    
    // Sort
    const sortBy = req.query.sort as string || 'name';
    if (sortBy === 'name') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price') {
      products.sort((a, b) => a.price - b.price);
    }
    
    const categories = CategoryService.getAllCategories();
    
    res.render('admin/products', {
      products,
      categories,
      selectedCategory: categoryId
    });
  }

  // Add product page
  export const addProductPage = (req: Request, res: Response) => {
    const categories = CategoryService.getAllCategories();
    res.render('admin/product-form', {
      product: null,
      categories
    });
  }

  // Add product
  export const addProduct = (req: Request, res: Response) => {
    const { name, categoryId, description, price, imageUrl, attributes, stock, featured } = req.body;
    
    let parsedAttributes = undefined;
    if (attributes) {
      try {
        parsedAttributes = JSON.parse(attributes);
      } catch (e) {
        // Invalid JSON, ignore
      }
    }
    
    ProductService.createProduct({
      categoryId: parseInt(categoryId),
      name,
      description,
      price: parseFloat(price),
      imageUrl,
      attributes: parsedAttributes,
      stock,
      featured: featured === 'true'
    });
    
    res.redirect('/admin/products');
  }

  // Edit product page
  export const editProductPage = (req: Request, res: Response) => {
    const productId = parseInt(req.params.id as string);
    const product = ProductService.getProductById(productId);
    
    if (!product) {
      return res.status(404).send('Product not found');
    }
    
    const categories = CategoryService.getAllCategories();
    res.render('admin/product-form', {
      product,
      categories
    });
  }

  // Edit product
  export const editProduct = (req: Request, res: Response) => {
    const productId = parseInt(req.params.id as string);
    const { name, categoryId, description, price, imageUrl, attributes, stock, featured } = req.body;
    
    let parsedAttributes = undefined;
    if (attributes) {
      try {
        parsedAttributes = JSON.parse(attributes);
      } catch (e) {
        // Invalid JSON, ignore
      }
    }
    
    ProductService.updateProduct(productId, {
      categoryId: parseInt(categoryId),
      name,
      description,
      price: parseFloat(price),
      imageUrl,
      attributes: parsedAttributes,
      stock,
      featured: featured === 'true'
    });
    
    res.redirect('/admin/products');
  }

  // Delete product (API)
  export const deleteProduct = (req: Request, res: Response) => {
    const productId = parseInt(req.params.id as string);
    const success = ProductService.deleteProduct(productId);
    
    res.json({ success });
  }

  // Orders page
  export const orders = (req: Request, res: Response) => {
    const statusFilter = req.query.status as string | undefined;
    
    let orders = OrderService.getAllOrders();
    
    if (statusFilter) {
      orders = orders.filter(o => o.status === statusFilter);
    }
    
    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    res.render('admin/orders', {
      orders,
      selectedStatus: statusFilter
    });
  }

  // Update order status (API)
  export const updateOrderStatus = (req: Request, res: Response) => {
    const orderId = parseInt(req.params.id as string);
    const { status } = req.body;
    
    const order = OrderService.updateOrderStatus(orderId, status);
    
    res.json({ success: !!order, order });
  }

