import { useLanguage } from "@/i18n/LanguageContext";
import type { ClientSummary } from "@/features/clients/model/clientSummary";
import FadeSection from "./FadeSection";

interface ClientsMarqueeSectionProps {
  clients: ClientSummary[];
}

export default function ClientsMarqueeSection({
  clients,
}: ClientsMarqueeSectionProps) {
  const { language } = useLanguage();

  if (clients.length === 0) return null;

  const doubled = [...clients, ...clients];

  return (
    <section className="py-28 border-y border-[var(--gis-border)] overflow-hidden">
      <div className="mx-auto mb-16 w-full max-w-[1600px] px-8 md:px-16 lg:px-24">
        <FadeSection>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
              <span className="h-px w-8 bg-[var(--brand-primary)]" />
              {language === "en" ? "Trusted By" : "يثق بنا"}
            </span>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-[var(--gis-text)] md:text-5xl">
              {language === "en" ? "Our Clients" : "عملاؤنا"}
            </h2>
          </div>
        </FadeSection>
      </div>

      {/* Fade masks */}
      <div className="relative">
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-32"
          style={{
            background:
              "linear-gradient(to right, var(--gis-bg), transparent)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-32"
          style={{
            background:
              "linear-gradient(to left, var(--gis-bg), transparent)",
          }}
          aria-hidden="true"
        />
        <div className="overflow-hidden">
          <div className="gis-marquee-track flex items-center gap-8 py-4">
            {doubled.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="group flex h-20 w-44 flex-shrink-0 items-center justify-center rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] transition-all duration-300 hover:border-[var(--brand-primary)]/50 hover:bg-[var(--gis-surface-2)]"
                style={{
                  boxShadow: "none",
                  transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0 20px rgba(211,168,6,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {client.logoUrl ? (
                  <img
                    src={client.logoUrl}
                    alt={client.name}
                    className="max-h-10 max-w-[120px] object-contain opacity-40 grayscale transition-all duration-400 group-hover:opacity-80 group-hover:grayscale-0"
                    onError={(event) => {
                      const target = event.target as HTMLImageElement;
                      target.style.display = "none";
                      target.nextElementSibling?.classList.remove("hidden");
                    }}
                  />
                ) : null}
                <span
                  className={`px-3 text-center text-xs font-bold tracking-wide text-[var(--gis-text-muted)] ${
                    client.logoUrl ? "hidden" : ""
                  }`}
                >
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}