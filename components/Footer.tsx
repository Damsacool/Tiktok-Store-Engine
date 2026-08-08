import { business } from "@/data/business";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-600">
      <p className="font-medium text-slate-900">{business.name}</p>
      <div className="mt-3 flex flex-col items-center gap-1 text-slate-600">
        <p>Localisation : {business.location}</p>
        <p className="font-semibold">Livraison rapide dans toute la {business.location}</p>
        <p>
          WhatsApp :{' '}
          <a
            href={`https://wa.me/${business.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--color-primary)] hover:opacity-80"
          >
            {business.whatsapp}
          </a>
        </p>
        {business.tiktok && <p>TikTok : {business.tiktok}</p>}
        {business.instagram && <p>Instagram : {business.instagram}</p>}
        {business.email && <p>Email : {business.email}</p>}
      </div>
      <p className="mt-4 text-xs text-slate-500">
        {new Date().getFullYear()} {business.name}. Tous droits reserves.
      </p>
    </footer>
  );
}