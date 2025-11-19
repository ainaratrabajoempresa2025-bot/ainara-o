import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Workshop, CartItem, UserProfile } from '../types';
import { MOCK_PRODUCTS, MOCK_WORKSHOPS } from '../constants';

interface ShopContextType {
  products: Product[];
  workshops: Workshop[];
  cart: CartItem[];
  user: UserProfile | null;
  isAdmin: boolean;
  addToCart: (product: Product, customization?: any, quantity?: number) => void;
  removeFromCart: (cartId: string) => void;
  toggleAdmin: () => void;
  bookWorkshop: (workshopId: string) => void;
  addJob: (product: Product) => void; // Admin function
  login: (name: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [workshops, setWorkshops] = useState<Workshop[]>(MOCK_WORKSHOPS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const addToCart = (product: Product, customization?: any, quantity: number = 1) => {
    const newItem: CartItem = {
      ...product,
      cartId: Math.random().toString(36).substr(2, 9),
      customization,
      quantity,
    };
    setCart((prev) => [...prev, newItem]);
  };

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const toggleAdmin = () => setIsAdmin(!isAdmin);

  const bookWorkshop = (workshopId: string) => {
    setWorkshops((prev) =>
      prev.map((w) =>
        w.id === workshopId && w.spotsLeft > 0
          ? { ...w, spotsLeft: w.spotsLeft - 1 }
          : w
      )
    );
    // In a real app, we would add this to user's orders
  };

  const addJob = (newProduct: Product) => {
      setProducts(prev => [...prev, newProduct]);
  }

  const login = (name: string) => {
      setUser({
          name,
          email: `${name.toLowerCase()}@example.com`,
          wishlist: [],
          orders: []
      })
  }

  return (
    <ShopContext.Provider
      value={{
        products,
        workshops,
        cart,
        user,
        isAdmin,
        addToCart,
        removeFromCart,
        toggleAdmin,
        bookWorkshop,
        addJob,
        login
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within a ShopProvider');
  return context;
};