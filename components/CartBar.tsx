"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { business } from "@/data/business";
import { formatPrice } from "@/lib/format"; 

export default function CartBar() {
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart } = useCart();
  const [open, setOpen] = useState(false);

  if (totalItems === 0) return null;

  const orderText = `Bonjour, je veux commander ceci :

${items
  .map((item) => `(${item.quantity}) ${item.name} : ${formatPrice(item.quantity * item.price)}`)
  .join("\n")}

Total : ${formatPrice(totalPrice)}

Pouvez vous confirmer la disponibilite ?`;

  const whatsappLink = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(orderText)}`;

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 flex items-end bg-black/60" onClick={() => setOpen(false)}>
          <div
            className="w-full rounded-t-2xl bg-slate-950 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-semibold text-white">Votre panier</h2>
            {items.map((item) => (
              <div key={item.id} className="mb-3 flex items-center justify-between text-slate-200">
                <div>
                  <p className="text-sm">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.price} CFA</p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="rounded-full bg-slate-800 px-2 py-1 text-white" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button className="rounded-full bg-slate-800 px-2 py-1 text-white" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400">✕</button>
                </div>
              </div>
            ))}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block w-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] py-3 text-center text-sm font-semibold text-white shadow-lg transition hover:opacity-95"
            >
              Commander via WhatsApp : {formatPrice(totalPrice)}
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:opacity-95"
      >
        {totalItems} article{totalItems > 1 ? "s" : ""} · {totalPrice} CFA
      </button>
    </>
  );
}
