// src/models/Order.ts
export interface OrderItem {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  attributes?: { [key: string]: string };
  subtotal: number;
}

export interface Order {
  id: number;
  customerId: number;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: 'PAID' | 'SHIPPED' | 'COMPLETED';
  createdAt: string;
}
