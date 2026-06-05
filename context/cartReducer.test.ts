import { describe, it, expect } from "vitest";
import { cartReducer, cartTotal, type CartState } from "./cartReducer";

const empty: CartState = { items: [] };

describe("cartReducer", () => {
  it("adds a new item with qty 1", () => {
    const s = cartReducer(empty, { type: "add", flavour: "glacier", name: "Blue Glacier", price: 3 });
    expect(s.items).toEqual([{ flavour: "glacier", name: "Blue Glacier", price: 3, qty: 1 }]);
  });
  it("increments qty when adding an existing flavour", () => {
    const s1 = cartReducer(empty, { type: "add", flavour: "glacier", name: "Blue Glacier", price: 3 });
    const s2 = cartReducer(s1, { type: "add", flavour: "glacier", name: "Blue Glacier", price: 3 });
    expect(s2.items[0].qty).toBe(2);
  });
  it("setQty removes item when qty <= 0", () => {
    const s1 = cartReducer(empty, { type: "add", flavour: "berry", name: "Berry Volt", price: 3 });
    const s2 = cartReducer(s1, { type: "setQty", flavour: "berry", qty: 0 });
    expect(s2.items).toHaveLength(0);
  });
  it("remove deletes a line", () => {
    const s1 = cartReducer(empty, { type: "add", flavour: "citrus", name: "Citrus Pulse", price: 3 });
    const s2 = cartReducer(s1, { type: "remove", flavour: "citrus" });
    expect(s2.items).toHaveLength(0);
  });
  it("cartTotal sums price*qty", () => {
    let s = cartReducer(empty, { type: "add", flavour: "glacier", name: "Blue Glacier", price: 3 });
    s = cartReducer(s, { type: "setQty", flavour: "glacier", qty: 4 });
    expect(cartTotal(s)).toBe(12);
  });
});
