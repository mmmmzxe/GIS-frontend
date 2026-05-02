const TICKER_ITEMS = [
  "CCTV & VIDEO SURVEILLANCE",
  "FIRE ALARM & DETECTION",
  "ACCESS CONTROL",
  "STRUCTURED CABLING",
  "SMART BUILDING SYSTEMS",
  "IP NETWORKING",
  "BUILDING AUTOMATION",
  "FIBER OPTIC NETWORKS",
];

export default function TickerStrip() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="overflow-hidden border-y py-4"
      style={{
        borderColor: "var(--gis-border)",
        background: "var(--gis-surface)",
      }}
    >
      <div className="gis-ticker-track flex gap-12 whitespace-nowrap">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-12 text-xs font-bold tracking-[0.25em] uppercase"
            style={{ color: "var(--gis-text-subtle)" }}
          >
            {item}
            <span
              className="text-[10px]"
              style={{ color: "var(--brand-primary)" }}
            >
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}