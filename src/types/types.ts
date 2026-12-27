import type { StateCreator } from 'zustand/vanilla';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export type Theme = 'light' | 'dark';

export interface ProductsSlice {
  products: Product[];
  status: Status;
  error: unknown | null;
  loadProducts: () => Promise<void>;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface CartSlice {
  cart: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export type StoreState = ProductsSlice & CartSlice;

export type SliceCreator<T> = StateCreator<StoreState, [], [], T>;
