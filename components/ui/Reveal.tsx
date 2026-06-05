"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  /** Stagger / sequence delay in seconds. */
  delay?: number;
  /** Adds a subtle depth (scale) pop in addition to the slide + fade. */
  depth?: boolean;
  className?: string;
};

/**
 * Scroll-triggered entrance: opacity 0 -> 1, y 40 -> 0, optional depth
 * scale 0.94 -> 1. Fires once when ~80px into the viewport so reveals land
 * just before the content is fully on screen.
 */
export function Reveal({ children, delay = 0, depth = false, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, scale: depth ? 0.94 : 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
