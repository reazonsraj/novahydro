/*
 * NovaHydro content data.
 *
 * COMPLIANCE: Copy is marketing-only. No medical, health, or therapeutic
 * claims. Language is limited to taste, refreshment, hydration, formulation,
 * convenience, and lifestyle. Nothing here states or implies that NovaHydro
 * treats, cures, prevents, or diagnoses anything, or delivers a health benefit.
 */

import { type FlavourKey } from "@/lib/colors";

export interface Flavour {
  key: FlavourKey;
  name: string;
  tagline: string;
  price: number;
  notes: string;
}

export const flavours: Flavour[] = [
  {
    key: "glacier",
    name: "Blue Glacier",
    tagline: "Crisp, clean, and ice-cool from the first sip.",
    price: 3,
    notes: "Cool blue raspberry with a clean, frosty finish.",
  },
  {
    key: "citrus",
    name: "Citrus Pulse",
    tagline: "Bright citrus zing that wakes up your water.",
    price: 3,
    notes: "Zesty lemon-lime with a sparkling citrus snap.",
  },
  {
    key: "tropical",
    name: "Tropical Surge",
    tagline: "A juicy island splash for your bottle.",
    price: 3,
    notes: "Mango, pineapple, and passionfruit in easy harmony.",
  },
  {
    key: "berry",
    name: "Berry Volt",
    tagline: "Bold mixed berries with a vivid, fruity kick.",
    price: 3,
    notes: "Ripe blackberry and blueberry with a smooth finish.",
  },
];

export interface Benefit {
  icon: string;
  title: string;
  body: string;
}

export const benefits: Benefit[] = [
  {
    icon: "⚡",
    title: "Balanced Electrolytes",
    body: "A clean blend of sodium, potassium, magnesium, and chloride for a refreshing electrolyte drink.",
  },
  {
    icon: "💧",
    title: "Light & Crisp Taste",
    body: "Smooth, never syrupy. Every flavour is built to taste great over ice or in a shaker.",
  },
  {
    icon: "🍃",
    title: "Zero Sugar, Clean Profile",
    body: "Naturally flavoured with zero added sugar, so it stays light and easy to drink all day.",
  },
  {
    icon: "🌀",
    title: "Fast Mixing",
    body: "Dissolves quickly in cold water with no clumps — just stir, sip, and go.",
  },
  {
    icon: "🎒",
    title: "Travel-Ready",
    body: "Single-serve format slips into a bag, drawer, or glovebox for hydration anywhere.",
  },
  {
    icon: "🏃",
    title: "Everyday Performance",
    body: "Made for training, desks, road trips, and everything in between.",
  },
];

export interface Ingredient {
  name: string;
  symbol: string;
  blurb: string;
}

export const ingredients: Ingredient[] = [
  {
    name: "Sodium",
    symbol: "Na",
    blurb: "A core electrolyte that gives NovaHydro its clean, balanced taste profile.",
  },
  {
    name: "Potassium",
    symbol: "K",
    blurb: "A key mineral electrolyte included in every NovaHydro serving.",
  },
  {
    name: "Magnesium",
    symbol: "Mg",
    blurb: "Rounds out the electrolyte mix for a smooth, full-bodied drink.",
  },
  {
    name: "Chloride",
    symbol: "Cl",
    blurb: "Pairs with sodium to complete a familiar, refreshing electrolyte blend.",
  },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Maya R.",
    role: "Trail Runner",
    quote: "Berry Volt is the only thing that makes me actually finish my water bottle on long runs.",
  },
  {
    name: "Devon K.",
    role: "Software Engineer",
    quote: "Citrus Pulse lives on my desk. It makes a glass of water feel like a treat.",
  },
  {
    name: "Priya S.",
    role: "Frequent Traveler",
    quote: "The single-serves are perfect for flights. Tropical Surge tastes like a mini vacation.",
  },
  {
    name: "Marcus T.",
    role: "Weekend Cyclist",
    quote: "Blue Glacier is so crisp and clean — I look forward to it after every ride.",
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const faq: Faq[] = [
  {
    q: "What does NovaHydro taste like?",
    a: "Light, crisp, and refreshing. Each flavour is designed to taste great over ice or shaken in cold water — never heavy or syrupy.",
  },
  {
    q: "When should I drink it?",
    a: "Whenever you want a more flavourful glass of water — during training, at your desk, on a road trip, or anytime you reach for a drink.",
  },
  {
    q: "Does it contain sugar?",
    a: "No. NovaHydro is naturally flavoured with zero added sugar, so it stays light and easy to enjoy throughout the day.",
  },
  {
    q: "What's in each serving?",
    a: "A clean electrolyte blend of sodium, potassium, magnesium, and chloride, plus natural flavour. That's it.",
  },
  {
    q: "How does shipping work?",
    a: "This is a demo storefront, so no orders are placed and nothing ships. The cart is here to showcase the experience only.",
  },
  {
    q: "Can I subscribe?",
    a: "The Subscribe & Save option is a visual demo. In a live store it would deliver your favourite flavours on a recurring schedule.",
  },
];
