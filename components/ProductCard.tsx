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
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
    >
      <div className="relative aspect-square w-full">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wide text-white/50">{product.category}</p>
        <h3 className="mt-1 font-semibold">{product.name}</h3>
        <p className="mt-1 text-white/70">{formatPrice(product.price)} CFA</p>
        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full rounded-full border border-white/20 py-2 text-sm font-medium hover:bg-white/10"
        >
          Ajouter au panier
        </button>
      </div>
    </motion.div>
  );
}