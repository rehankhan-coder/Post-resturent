
import { Product, Category, Table } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  { id: 1, name: "Truffle Fries", price: 8, category: Category.Starters, stock: 50, imageUrl: 'https://picsum.photos/id/20/400/300' },
  { id: 2, name: "Bruschetta", price: 7, category: Category.Starters, stock: 40, imageUrl: 'https://picsum.photos/id/30/400/300' },
  { id: 3, name: "Crispy Calamari", price: 10, category: Category.Starters, stock: 30, imageUrl: 'https://picsum.photos/id/40/400/300' },
  { id: 4, name: "Filet Mignon (6 oz.)", price: 38, category: Category.MainCourse, stock: 25, imageUrl: 'https://picsum.photos/id/50/400/300' },
  { id: 5, name: "Grilled Salmon", price: 30, category: Category.MainCourse, stock: 35, imageUrl: 'https://picsum.photos/id/60/400/300' },
  { id: 6, name: "Vegan Risotto", price: 22, category: Category.MainCourse, stock: 20, imageUrl: 'https://picsum.photos/id/70/400/300' },
  { id: 7, name: "Margherita Pizza", price: 18, category: Category.MainCourse, stock: 40, imageUrl: 'https://picsum.photos/id/80/400/300' },
  { id: 8, name: "Tiramisu", price: 9, category: Category.Desserts, stock: 30, imageUrl: 'https://picsum.photos/id/90/400/300' },
  { id: 9, name: "Lemon Meringue Pie", price: 8, category: Category.Desserts, stock: 25, imageUrl: 'https://picsum.photos/id/100/400/300' },
  { id: 10, name: "Dark Chocolate Soufflé", price: 12, category: Category.Desserts, stock: 15, imageUrl: 'https://picsum.photos/id/110/400/300' },
  { id: 11, name: "Mango Mojito", price: 12, category: Category.Beverages, stock: 60, imageUrl: 'https://picsum.photos/id/120/400/300' },
  { id: 12, name: "Cold Brew Coffee", price: 5, category: Category.Beverages, stock: 100, imageUrl: 'https://picsum.photos/id/130/400/300' },
  { id: 13, name: "Sparkling Water", price: 3, category: Category.Beverages, stock: 200, imageUrl: 'https://picsum.photos/id/140/400/300' },
];

export const INITIAL_TABLES: Table[] = [
  { id: 1, name: "Table 1", status: 'available' },
  { id: 2, name: "Table 2", status: 'available' },
  { id: 3, name: "Table 3", status: 'available' },
  { id: 4, name: "Table 4", status: 'available' },
  { id: 5, name: "Patio 1", status: 'available' },
  { id: 6, name: "Patio 2", status: 'available' },
  { id: 7, name: "Bar 1", status: 'available' },
  { id: 8, name: "Bar 2", status: 'available' },
];

export const TAX_RATE = 0.085; // 8.5%
