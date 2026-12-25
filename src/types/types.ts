import type { StateCreator } from 'zustand/vanilla';

export type ResponseState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: unknown };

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
  setProducts: (products: Product[]) => void;
}

export interface CartItem {
  product: Product;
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
