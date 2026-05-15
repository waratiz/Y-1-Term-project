// src/models/Product.ts
export interface ProductAttribute {
  name: string;
  options: string[];
}

export interface Product {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  attributes?: ProductAttribute[];
  featured: boolean;
  stock: 'in-stock' | 'out-of-stock';
}
