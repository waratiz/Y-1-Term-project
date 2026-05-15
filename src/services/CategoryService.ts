// src/services/CategoryService.ts
import fs from 'fs';
import path from 'path';
import { Category } from '../models/Category';

const DATA_FILE = path.join(__dirname, '../../data/categories.json');

  export const getAllCategories = (): Category[]  => {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  }

  export const getCategoryById = (id: number): Category | undefined => {
    const categories = getAllCategories();
    return categories.find(c => c.id === id);
  }

  export const getCategoryBySlug = (slug: string): Category | undefined => {
    const categories = getAllCategories();
    return categories.find(c => c.slug === slug);
  }

