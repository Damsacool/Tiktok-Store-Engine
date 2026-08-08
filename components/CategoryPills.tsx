"use client";

import { useState } from "react";

type Props = {
  categories: string[];
  onSelect: (category: string | null) => void;
};

export default function CategoryPills({ categories, onSelect }: Props) {
  const [active, setActive] = useState<string | null>(null);

  const handleClick = (category: string | null) => {
    setActive(category);
    onSelect(category);
  };

  return (
    <div className="flex gap-2 overflow-x-auto px-6 pb-4">
      <button
        onClick={() => handleClick(null)}
        className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm ${
          active === null ? "bg-[var(--color-primary)] text-white" : "border-slate-200 text-slate-500"
        }`}
      >
        Tout
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleClick(cat)}
          className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm ${
            active === cat ? "bg-[var(--color-primary)] text-white" : "border-slate-200 text-slate-500"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}