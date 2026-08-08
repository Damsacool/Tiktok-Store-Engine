"use client";

import { motion, useReducedMotion } from "framer-motion";
import { business } from "@/data/business";
import { products } from "@/data/products";

export default function Hero() {
const shouldReduceMotion = useReducedMotion();
  return (
    <section className="relative overflow-hidden py-8 px-6 text-center">
      <div className="mb-8 overflow-hidden whitespace-nowrap border-y border-slate-200/60 py-2">
        <motion.div
          className="inline-block"
          animate={shouldReduceMotion ? {} : { x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...products, ...products].map((p, i) => (
            <span key={`${p.id}-${i}`} className="mx-6 text-sm text-slate-500">
              {p.name} · {p.price} CFA
            </span>
          ))}
        </motion.div>
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl"
      >
        {business.heroTitle}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mx-auto mt-4 max-w-md text-slate-600"
      >
        {business.heroSubtitle}
      </motion.p>
    </section>
  );
}