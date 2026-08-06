import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4">
      <Link href="/" className="flex items-center gap-3 text-slate-900">
        <div className="relative h-12 w-12 overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm">
          <Image src={business.logo} alt={business.name} fill className="object-contain" />
        </div>
        <div>
          <p className="text-lg font-bold tracking-tight">{business.name}</p>
          <p className="text-xs text-slate-500">Sacs chics, confort et style</p>
        </div>
      </Link>
      <a
        href={`https://wa.me/${business.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
      >
        Commander sur WhatsApp
      </a>
    </nav>
  );
}
