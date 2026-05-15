// src/models/User.ts
export interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'admin';
}
