'use client';

import { create } from 'zustand';
import { Product } from './products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const loadCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('solar-enger-cart');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed?.items || [];
    }
  } catch (e) {
    console.error('Error loading cart from localStorage:', e);
  }
  return [];
};

const saveCart = (items: CartItem[]) => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('solar-enger-cart', JSON.stringify({ items }));
    } catch (e) {
      console.error('Error saving cart to localStorage:', e);
    }
  }
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: typeof window !== 'undefined' ? loadCart() : [],
  addToCart: (product, quantity) => {
    set((state) => {
      const existingItem = state.items.find((item) => item.product.id === product.id);
      const newItems = existingItem
        ? state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...state.items, { product, quantity }];
      saveCart(newItems);
      return { items: newItems };
    });
  },
  removeFromCart: (productId) => {
    set((state) => {
      const newItems = state.items.filter((item) => item.product.id !== productId);
      saveCart(newItems);
      return { items: newItems };
    });
  },
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => {
      const newItems = state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      saveCart(newItems);
      return { items: newItems };
    });
  },
  clearCart: () => {
    saveCart([]);
    set({ items: [] });
  },
  getTotalPrice: () => {
    return get().items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  },
  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
}));