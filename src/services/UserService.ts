// src/services/UserService.ts
import fs from 'fs';
import path from 'path';
import { User } from '../models/User';

const DATA_FILE = path.join(__dirname, '../../data/users.json');

  export const getAllUsers = (): User[] => {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  }

  export const getUserById = (id: number): User | undefined => {
    const users = getAllUsers();
    return users.find(u => u.id === id);
  }

  export const getUserByUsername = (username: string): User | undefined => {
    const users = getAllUsers();
    return users.find(u => u.username === username);
  }

  export const getUserByEmail = (email: string): User | undefined => {
    const users = getAllUsers();
    return users.find(u => u.email === email);
  }

  export const createUser = (name: string, email: string, password: string): User => {
    const users = getAllUsers();
    const newId = Math.max(...users.map(u => u.id), 0) + 1;
    const username = email.split('@')[0] + newId;
    const newUser: User = { id: newId, username, name, email, password, role: 'customer' };
    users.push(newUser);
    fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
    return newUser;
  }

