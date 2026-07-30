import Link from "next/link";
import { business } from "@/data/business";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4">
      <Link href="/" className="text-lg font-bold tracking-tight">
        {business.name}
      </Link>
      <a
        href={`https://wa.me/${business.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full px-4 py-2 text-sm font-medium"
        style={{ backgroundColor: "var(--color-whatsapp)" }}
      >
        Commander sur WhatsApp
      </a>
    </nav>
  );
}