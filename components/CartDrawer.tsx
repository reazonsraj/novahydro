"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { cartTotal } from "@/context/cartReducer";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CartDrawer() {
  const { state, open, setOpen, setQty } = useCart();
  const total = cartTotal(state);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
            aria-hidden
          />

          {/* Panel */}
          <motion.aside
            className="glass fixed right-0 top-0 z-[70] flex h-full w-full flex-col border-l border-white/10 sm:w-[420px]"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h2 className="text-lg font-bold tracking-tight text-white">Your Cart</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-silver/70 transition-colors hover:text-aqua"
                aria-label="Close cart"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {state.items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 h-14 w-14 rounded-full border border-white/10 bg-white/5" />
                  <p className="text-silver/70">Your cart is empty.</p>
                  <p className="mt-1 text-sm text-silver/50">
                    Add a flavour to get started.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {state.items.map((line) => (
                    <li
                      key={line.flavour}
                      className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-white">{line.name}</p>
                        <p className="text-sm text-silver/60">
                          ${line.price.toFixed(2)} each
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center rounded-full border border-white/10">
                          <button
                            type="button"
                            onClick={() => setQty(line.flavour, line.qty - 1)}
                            className="px-3 py-1 text-silver/80 transition-colors hover:text-aqua"
                            aria-label={`Decrease ${line.name} quantity`}
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm font-semibold text-white">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(line.flavour, line.qty + 1)}
                            className="px-3 py-1 text-silver/80 transition-colors hover:text-aqua"
                            aria-label={`Increase ${line.name} quantity`}
                          >
                            +
                          </button>
                        </div>
                        <span className="w-14 text-right font-semibold text-aqua">
                          ${(line.price * line.qty).toFixed(2)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <footer className="border-t border-white/10 px-6 py-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-silver/70">Total</span>
                <span className="text-2xl font-bold text-white">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="w-full cursor-not-allowed rounded-full bg-white/10 py-3 text-center font-semibold text-silver/50"
              >
                Checkout
              </button>
              <p className="mt-3 text-center text-xs text-silver/40">
                Demo store — checkout disabled
              </p>
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
