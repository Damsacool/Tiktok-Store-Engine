export default function TrustBadges() {
  const badges = [
    "Livraison rapide",
    "Paiement a la livraison",
    "WhatsApp disponible 7j/7",
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 px-6 py-4 text-sm text-slate-600">
      {badges.map((badge) => (
        <span key={badge} className="flex items-center gap-1">
          <span style={{ color: "var(--color-primary)" }}>✓</span> {badge}
        </span>
      ))}
    </div>
  );
}