"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
} from "react";
import {
  cartReducer,
  type CartState,
} from "./cartReducer";
import { type FlavourKey } from "@/lib/colors";

interface CartContextValue {
  state: CartState;
  add: (flavour: FlavourKey, name: string, price: number) => void;
  setQty: (flavour: FlavourKey, qty: number) => void;
  remove: (flavour: FlavourKey) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [open, setOpen] = useState(false);

  const add = useCallback(
    (flavour: FlavourKey, name: string, price: number) =>
      dispatch({ type: "add", flavour, name, price }),
    [],
  );
  const setQty = useCallback(
    (flavour: FlavourKey, qty: number) =>
      dispatch({ type: "setQty", flavour, qty }),
    [],
  );
  const remove = useCallback(
    (flavour: FlavourKey) => dispatch({ type: "remove", flavour }),
    [],
  );
  const clear = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo<CartContextValue>(
    () => ({ state, add, setQty, remove, clear, open, setOpen }),
    [state, add, setQty, remove, clear, open],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
