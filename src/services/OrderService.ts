// src/services/OrderService.ts
import fs from 'fs';
import path from 'path';
import { Order, OrderItem } from '../models/Order';

const DATA_FILE = path.join(__dirname, '../../data/orders.json');

  export const getAllOrders = (): Order[] => {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  }

  export const getOrderById = (id: number): Order | undefined => {
    const orders = getAllOrders();
    return orders.find(o => o.id === id);
  }

  export const getOrdersByCustomer = (customerId: number): Order[] => {
    const orders = getAllOrders();
    return orders.filter(o => o.customerId === customerId).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  export const createOrder = (customerId: number, customerName: string, items: OrderItem[]): Order => {
    const orders = getAllOrders();
    const newId = Math.max(...orders.map(o => o.id), 0) + 1;
    
    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    
    const newOrder: Order = {
      id: newId,
      customerId,
      customerName,
      items,
      total,
      status: 'PAID',
      createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    saveOrders(orders);
    return newOrder;
  }

  export const updateOrderStatus = (id: number, status: 'PAID' | 'SHIPPED' | 'COMPLETED'): Order | null => {
    const orders = getAllOrders();
    const index = orders.findIndex(o => o.id === id);
    
    if (index === -1) return null;
    
    orders[index].status = status;
    saveOrders(orders);
    return orders[index];
  }

   const saveOrders = (orders: Order[]): void => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(orders, null, 2));
  }
