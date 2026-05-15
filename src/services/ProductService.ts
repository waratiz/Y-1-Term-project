// src/services/ProductService.ts
import fs from 'fs';
import path from 'path';
import { Product } from '../models/Product';

const DATA_FILE = path.join(__dirname, '../../data/products.json');

  export const getAllProducts = (): Product[] => {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  }

  export const getProductById = (id: number): Product | undefined => {
    const products = getAllProducts();
    return products.find(p => p.id === id);
  }

  export const getProductsByCategory = (categoryId: number): Product[] => {
    const products = getAllProducts();
    return products.filter(p => p.categoryId === categoryId);
  }

  export const getFeaturedProducts = (): Product[] => {
    const products = getAllProducts();
    return products.filter(p => p.featured);
  }

  export const searchProducts = (query: string, categoryId?: number): Product[] => {
    let products = getAllProducts();
    
    if (categoryId) {
      products = products.filter(p => p.categoryId === categoryId);
    }

    if (query) {
      const lowerQuery = query.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
      );
    }

    return products;
  }

  export const createProduct = (product: Omit<Product, 'id'>): Product => {
    const products = getAllProducts();
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    const newProduct = { ...product, id: newId };
    products.push(newProduct);
    saveProducts(products);
    return newProduct;
  }

  export const updateProduct = (id: number, updates: Partial<Product>): Product | null => {
    const products = getAllProducts();
    const index = products.findIndex(p => p.id === id);
    
    if (index === -1) return null;
    
    products[index] = { ...products[index], ...updates, id };
    saveProducts(products);
    return products[index];
  }

  export const deleteProduct = (id: number): boolean => {
    const products = getAllProducts();
    const filtered = products.filter(p => p.id !== id);
    
    if (filtered.length === products.length) return false;
    
    saveProducts(filtered);
    return true;
  }

  export const saveProducts = (products: Product[]): void => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
  }
