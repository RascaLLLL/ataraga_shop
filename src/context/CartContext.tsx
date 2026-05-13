"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
} from "react";
import { Cart, CartItem, Product } from "@/lib/types";

// ─── State ────────────────────────────────────────────────────────────────────

interface CartState extends Cart {
  isOpen: boolean;
}

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
  isOpen: false,
};

// ─── Actions ──────────────────────────────────────────────────────────────────

type CartAction =
  | { type: "ADD_ITEM"; product: Product; size: string }
  | { type: "REMOVE_ITEM"; productId: string; size: string }
  | { type: "UPDATE_QUANTITY"; productId: string; size: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "OPEN" }
  | { type: "CLOSE" };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function computeTotals(items: CartItem[]): Pick<Cart, "total" | "itemCount"> {
  return {
    total: items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
  };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingIndex = state.items.findIndex(
        (i) => i.product.id === action.product.id && i.size === action.size
      );
      let newItems: CartItem[];
      if (existingIndex >= 0) {
        newItems = state.items.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [
          ...state.items,
          { product: action.product, size: action.size, quantity: 1 },
        ];
      }
      return { ...state, items: newItems, ...computeTotals(newItems), isOpen: true };
    }
    case "REMOVE_ITEM": {
      const newItems = state.items.filter(
        (i) => !(i.product.id === action.productId && i.size === action.size)
      );
      return { ...state, items: newItems, ...computeTotals(newItems) };
    }
    case "UPDATE_QUANTITY": {
      const newItems =
        action.quantity === 0
          ? state.items.filter(
              (i) =>
                !(i.product.id === action.productId && i.size === action.size)
            )
          : state.items.map((i) =>
              i.product.id === action.productId && i.size === action.size
                ? { ...i, quantity: action.quantity }
                : i
            );
      return { ...state, items: newItems, ...computeTotals(newItems) };
    }
    case "CLEAR":
      return { ...initialState };
    case "OPEN":
      return { ...state, isOpen: true };
    case "CLOSE":
      return { ...state, isOpen: false };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface CartContextValue extends CartState {
  addItem: (product: Product, size: string) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((product: Product, size: string) => {
    dispatch({ type: "ADD_ITEM", product, size });
  }, []);

  const removeItem = useCallback((productId: string, size: string) => {
    dispatch({ type: "REMOVE_ITEM", productId, size });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      dispatch({ type: "UPDATE_QUANTITY", productId, size, quantity });
    },
    []
  );

  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);
  const openCart = useCallback(() => dispatch({ type: "OPEN" }), []);
  const closeCart = useCallback(() => dispatch({ type: "CLOSE" }), []);

  return (
    <CartContext.Provider
      value={{
        ...state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
