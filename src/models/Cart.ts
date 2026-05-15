// src/models/Cart.ts
export interface CartItem {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  attributes?: { [key: string]: string };
  imageUrl: string;
}

export interface Cart {
  items: CartItem[];
}
