
export enum Category {
  Starters = "Starters",
  MainCourse = "Main Course",
  Desserts = "Desserts",
  Beverages = "Beverages",
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  stock: number;
  imageUrl: string;
}

export interface OrderItem extends Product {
  quantity: number;
  notes?: string;
}

export enum OrderStatus {
  Pending = "Pending",
  SentToKitchen = "Sent to Kitchen",
  Preparing = "Preparing",
  Ready = "Ready",
  Served = "Served",
  Paid = "Paid",
  Cancelled = "Cancelled"
}

export interface Order {
  id: string;
  tableId: number;
  items: OrderItem[];
  subtotal: number;
  tip: number;
  tax: number;
  total: number;
  status: OrderStatus;
  timestamp: Date;
}

export interface Table {
  id: number;
  name: string;
  status: 'available' | 'occupied';
  orderId?: string | null;
}

export enum UserRole {
  Manager = "Manager",
  Cashier = "Cashier",
  Kitchen = "Kitchen Staff",
}

export enum AppView {
  POS = "pos",
  Dashboard = "dashboard",
  Kitchen = "kitchen",
}
