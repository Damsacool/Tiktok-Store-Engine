import { business } from "@/data/business";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/50">
      <p className="font-medium text-white/80">{business.name}</p>
      <div className="mt-3 flex flex-col items-center gap-1">
        <p>Localisation : {business.location}</p>
        <p>WhatsApp : {business.whatsapp}</p>
        {business.tiktok && <p>TikTok : {business.tiktok}</p>}
        {business.instagram && <p>Instagram : {business.instagram}</p>}
        {business.email && <p>Email : {business.email}</p>}
      </div>
      <p className="mt-4 text-xs">
        {new Date().getFullYear()} {business.name}. Tous droits reserves.
      </p>
    </footer>
  );
}