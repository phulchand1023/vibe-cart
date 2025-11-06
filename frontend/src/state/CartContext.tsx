import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Product, Cart, CartItem, Receipt } from '../types';
import { apiClient } from '../api/client';

interface CartState {
  products: Product[];
  allProducts: Product[];
  cart: Cart;
  loading: boolean;
  error: string | null;
  receipt: Receipt | null;
}

type CartAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'FILTER_PRODUCTS'; payload: Product[] }
  | { type: 'SET_CART'; payload: Cart }
  | { type: 'SET_RECEIPT'; payload: Receipt | null };

const initialState: CartState = {
  products: [],
  allProducts: [],
  cart: { items: [], subtotal: 0, tax: 0, total: 0 },
  loading: false,
  error: null,
  receipt: null,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, allProducts: action.payload, loading: false };
    case 'SET_CART':
      return { ...state, cart: action.payload, loading: false };
    case 'SET_RECEIPT':
      return { ...state, receipt: action.payload };
    case 'FILTER_PRODUCTS':
      return { ...state, products: action.payload };
    default:
      return state;
  }
}

interface CartContextType extends CartState {
  loadProducts: () => Promise<void>;
  loadCart: () => Promise<void>;
  addToCart: (productId: string, qty: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  checkout: (customer: { name: string; email: string }) => Promise<void>;
  clearReceipt: () => void;
  searchProducts: (term: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const loadProducts = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const products = await apiClient.getProducts();
      dispatch({ type: 'SET_PRODUCTS', payload: products });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as Error).message });
    }
  };

  const loadCart = async () => {
    try {
      const cart = await apiClient.getCart();
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as Error).message });
    }
  };

  const addToCart = async (productId: string, qty: number) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const cart = await apiClient.addToCart(productId, qty);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as Error).message });
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const cart = await apiClient.removeFromCart(itemId);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as Error).message });
    }
  };

  const checkout = async (customer: { name: string; email: string }) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      const { receipt } = await apiClient.checkout(customer);
      dispatch({ type: 'SET_RECEIPT', payload: receipt });
      dispatch({ type: 'SET_CART', payload: { items: [], subtotal: 0, tax: 0, total: 0 } });
      dispatch({ type: 'SET_LOADING', payload: false });
    } catch (error) {

      dispatch({ type: 'SET_ERROR', payload: (error as Error).message });
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const clearReceipt = () => {
    dispatch({ type: 'SET_RECEIPT', payload: null });
  };

  const searchProducts = (term: string) => {
    if (!term.trim()) {
      dispatch({ type: 'FILTER_PRODUCTS', payload: state.allProducts });
    } else {
      const filtered = state.allProducts.filter(product =>
        product.name.toLowerCase().includes(term.toLowerCase())
      );
      dispatch({ type: 'FILTER_PRODUCTS', payload: filtered });
    }
  };

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const value: CartContextType = {
    ...state,
    loadProducts,
    loadCart,
    addToCart,
    removeFromCart,
    checkout,
    clearReceipt,
    searchProducts,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}