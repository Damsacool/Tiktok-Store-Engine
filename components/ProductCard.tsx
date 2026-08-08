"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="flex flex-col justify-start gap-2 p-3">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-slate-500">{product.category}</p>
          <h3 className="text-base font-semibold text-slate-900">{product.name}</h3>
          <div className="space-y-1">
            {product.originalPrice ? (
              <>
                <p className="text-sm text-slate-500 line-through">{formatPrice(product.originalPrice)}</p>
                <p className="text-lg font-semibold text-slate-900">{formatPrice(product.price)}</p>
              </>
            ) : (
              <p className="text-lg font-semibold text-slate-900">{formatPrice(product.price)}</p>
            )}
          </div>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="mt-2 w-full rounded-full bg-[var(--color-primary)] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--color-accent)]"
        >
          Ajouter au panier
        </button>
      </div>
    </motion.div>
  );
}
