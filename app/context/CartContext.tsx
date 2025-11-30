"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

// --------------------
// Types
// --------------------
export type CartItem = {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  thumbnail: string;
};

export type CartContextType = {
  state: CartItem[];
  totalItems: number;
  addToCart: (item: CartItem) => void;
  updateCartItem: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  loaded: boolean; // indicates cart has been loaded from localStorage
};

// --------------------
// Context
// --------------------
const CartContext = createContext<CartContextType | null>(null);

// --------------------
// Provider
// --------------------
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<CartItem[]>([]);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [loaded, setLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCart = localStorage.getItem("cart");
      setState(savedCart ? JSON.parse(savedCart) : []);
    }
    setLoaded(true);
  }, []);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("cart", JSON.stringify(state));
    }
  }, [state, loaded]);

  // Update total items count
  useEffect(() => {
    const total = state.reduce((acc, item) => acc + item.quantity, 0);
    setTotalItems(total);
  }, [state]);

  // --------------------
  // Cart Operations
  // --------------------
  const addToCart = (item: CartItem) => {
    setState((prev) => {
      const existing = prev.find((i) => i._id === item._id);
      if (existing) {
        return prev.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });
  };

  const updateCartItem = (id: string, quantity: number) => {
    setState((prev) =>
      prev.map((item) => (item._id === id ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (id: string) => {
    setState((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => setState([]);

  return (
    <CartContext.Provider
      value={{
        state,
        totalItems,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
        loaded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// --------------------
// Hook
// --------------------
export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
