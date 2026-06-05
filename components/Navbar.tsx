"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { cartCount } from "@/context/cartReducer";

const LINKS = [
  { href: "#flavours", label: "Flavours" },
  { href: "#benefits", label: "Benefits" },
  { href: "#ingredients", label: "Ingredients" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const { state, setOpen } = useCart();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const count = cartCount(state);

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 24;
    if (next !== scrolled) setScrolled(next);
  });

  return (
    <motion.header
      className="sticky top-0 z-50 transition-colors duration-300"
      initial={false}
      animate={{
        backgroundColor: scrolled ? "rgba(10,22,38,0.72)" : "rgba(10,22,38,0.28)",
        backdropFilter: scrolled ? "blur(20px)" : "blur(8px)",
        borderColor: scrolled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.04)",
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="text-lg text-white">NOVAHYDRO</span>
          <span className="h-2 w-2 rounded-full bg-aqua glow-aqua" aria-hidden />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-silver/80 transition-colors hover:text-aqua"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="glass rounded-full px-5 py-2 text-sm font-semibold text-white transition-all hover:text-aqua hover:glow-aqua"
        >
          Cart ({count})
        </button>
      </nav>
    </motion.header>
  );
}
