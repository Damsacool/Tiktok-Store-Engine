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
            className="w-full rounded-t-2xl bg-[#0f0f10] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 font-semibold">Votre panier</h2>
            {items.map((item) => (
              <div key={item.id} className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-sm">{item.name}</p>
                  <p className="text-xs text-white/50">{item.price} CFA</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400">✕</button>
                </div>
              </div>
            ))}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block w-full rounded-full py-3 text-center font-medium"
              style={{ backgroundColor: "var(--color-whatsapp)" }}
            >
              Commander via WhatsApp — {totalPrice} CFA
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-full px-6 py-3 text-sm font-medium shadow-lg"
        style={{ backgroundColor: "var(--color-whatsapp)" }}
      >
        {totalItems} article{totalItems > 1 ? "s" : ""} · {totalPrice} CFA
      </button>
    </>
  );
}
