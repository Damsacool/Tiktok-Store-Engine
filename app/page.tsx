"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CategoryPills from "@/components/CategoryPills";
import { products } from "@/data/products";
import CartBar from "@/components/CartBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustBadges from "@/components/TrustBadges";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(products.map((p) => p.category)));
  const filtered = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  return (
    <main>
      <Navbar />
      <Hero />
      <TrustBadges />
      <CategoryPills categories={categories} onSelect={setActiveCategory} />
      <section id="collection" className="grid grid-cols-2 gap-4 px-6 pb-16 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
      <Footer />
      <CartBar />
    </main>
  );
}