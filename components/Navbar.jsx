import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";

export default function Navbar() {
  const initials = business.name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0]?.toUpperCase())
    .slice(0, 2)
    .join("");

  return (
    <nav className="flex items-center justify-between px-6 py-4">
      <Link href="/" className="flex items-center gap-3 text-slate-900">
        <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-[var(--color-primary)] shadow-sm">
          {business.logo ? (
            <Image src={business.logo} alt={business.name} fill className="object-contain" />
          ) : (
            <span className="text-sm font-bold uppercase tracking-tight text-white">
              {initials || "F"}
            </span>
          )}
        </div>
        <div>
          <p className="text-lg font-bold tracking-tight text-slate-950">{business.name}</p>
          <p className="text-xs text-slate-500">Sacs tendance, livraison rapide</p>
        </div>
      </Link>
      <a
        href={`#collection`}
        className="rounded-full bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--color-accent)]"
      >
        Voir la collection
      </a>
    </nav>
  );
}
