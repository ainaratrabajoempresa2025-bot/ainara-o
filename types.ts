export enum Category {
  MUGS = 'Tazas',
  CASES = 'Fundas',
  STATIONERY = 'Papelería',
  DECOR = 'Decoración',
  PLUSHIES = 'Peluches'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  image: string;
  customizable: boolean;
}

export interface Workshop {
  id: string;
  title: string;
  date: string; // ISO date string
  price: number;
  image: string;
  spotsLeft: number;
  description: string;
}

export interface CartItem extends Product {
  cartId: string;
  customization?: {
    text?: string;
    color?: string;
    note?: string;
  };
  quantity: number;
}

export interface UserProfile {
  name: string;
  email: string;
  wishlist: string[]; // Product IDs
  orders: any[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}