import type { FlavourKey } from "@/lib/colors";

export interface CartLine { flavour: FlavourKey; name: string; price: number; qty: number; }
export interface CartState { items: CartLine[]; }

export type CartAction =
  | { type: "add"; flavour: FlavourKey; name: string; price: number }
  | { type: "setQty"; flavour: FlavourKey; qty: number }
  | { type: "remove"; flavour: FlavourKey }
  | { type: "clear" };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const existing = state.items.find((i) => i.flavour === action.flavour);
      if (existing) {
        return { items: state.items.map((i) => i.flavour === action.flavour ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { items: [...state.items, { flavour: action.flavour, name: action.name, price: action.price, qty: 1 }] };
    }
    case "setQty": {
      if (action.qty <= 0) return { items: state.items.filter((i) => i.flavour !== action.flavour) };
      return { items: state.items.map((i) => i.flavour === action.flavour ? { ...i, qty: action.qty } : i) };
    }
    case "remove":
      return { items: state.items.filter((i) => i.flavour !== action.flavour) };
    case "clear":
      return { items: [] };
    default:
      return state;
  }
}

export const cartCount = (s: CartState) => s.items.reduce((n, i) => n + i.qty, 0);
export const cartTotal = (s: CartState) => s.items.reduce((n, i) => n + i.qty * i.price, 0);
