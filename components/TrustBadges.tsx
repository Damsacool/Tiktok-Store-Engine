export default function TrustBadges() {
  const badges = [
    "Livraison rapide",
    "Paiement a la livraison",
    "WhatsApp disponible 7j/7",
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 px-6 py-4 text-sm text-white/70">
      {badges.map((badge) => (
        <span key={badge} className="flex items-center gap-1">
          <span style={{ color: "var(--color-whatsapp)" }}>✓</span> {badge}
        </span>
      ))}
    </div>
  );
}