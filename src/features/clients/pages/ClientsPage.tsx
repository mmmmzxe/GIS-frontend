import { useLanguage } from "@/i18n/LanguageContext";
import { useClients } from "@/features/clients/api/useClients";
import { Globe, Building2, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import FadeSection from "@/features/home/components/FadeSection";

import PageHero from "@/shared/components/layout/PageHero";

const SECTORS = [
  { label: "Government & Defense",   count: "40+", icon: Building2 },
  { label: "Healthcare",             count: "25+", icon: Building2 },
  { label: "Oil & Gas",              count: "30+", icon: Building2 },
  { label: "Education",              count: "20+", icon: Building2 },
  { label: "Hospitality & Retail",   count: "15+", icon: Building2 },
  { label: "Industrial & Logistics", count: "10+", icon: Building2 },
];

export default function ClientsPage() {
  const { language } = useLanguage();
  const { data: clients, isLoading } = useClients();

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">
      <PageHero
        eyebrow={language === "en" ? "Who We Serve" : "من نخدم"}
        title={
          language === "en" ? (
            <>Trusted by<br /><span style={{ color: "var(--brand-primary)" }}>120+</span> Organizations</>
          ) : (
            <>موثوق به من<br /><span style={{ color: "var(--brand-primary)" }}>+120</span> مؤسسة</>
          )
        }
        description={
          language === "en"
            ? "From national governments to global enterprises — we protect the systems that matter most."
            : "من الحكومات الوطنية إلى الشركات العالمية — نحمي الأنظمة الأكثر أهمية."
        }
        backgroundImage="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=60"
      />

      {/* ── Sectors ── */}
      <section className="py-20 border-b border-[var(--gis-border)]">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <FadeSection className="mb-14">
            <span className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
              <span className="h-px w-8 bg-[var(--brand-primary)]" />
              {language === "en" ? "Sectors We Serve" : "القطاعات التي نخدمها"}
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[var(--gis-text)] tracking-tight">
              {language === "en" ? "Industry Expertise" : "خبرة صناعية"}
            </h2>
          </FadeSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SECTORS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center gap-3 rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] p-6 text-center transition-all duration-300 hover:border-[var(--brand-primary)]/50"
              >
                <span className="text-2xl font-black" style={{ color: "var(--brand-primary)" }}>{s.count}</span>
                <span className="text-xs font-semibold text-[var(--gis-text-muted)] leading-snug">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Client logos grid ── */}
      <section className="py-24 relative overflow-hidden">
        {/* Glow effect in background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[var(--brand-primary)] opacity-[0.02] blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <FadeSection className="mb-20 text-center flex flex-col items-center">
            <span className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
              <span className="h-px w-8 bg-[var(--brand-primary)]" />
              {language === "en" ? "Our Clients" : "عملاؤنا"}
              <span className="h-px w-8 bg-[var(--brand-primary)]" />
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[var(--gis-text)] tracking-tight">
              {language === "en" ? "Organizations That Trust GIS" : "مؤسسات تثق بـ GIS"}
            </h2>
          </FadeSection>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="aspect-[3/2] rounded-md border border-[var(--gis-border)] bg-[var(--gis-surface)] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 relative">
              {clients?.map((client, i) => (
                <motion.div
                  key={client.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative flex flex-col items-center justify-center aspect-[3/2] rounded-xl border border-[var(--gis-border)] bg-[var(--gis-surface)] p-8 transition-all duration-500 overflow-hidden"
                  style={{
                    background: "linear-gradient(145deg, var(--gis-surface) 0%, rgba(255,255,255,0.02) 100%)",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--brand-primary)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(211,168,6,0.15)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--gis-border)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}
                >
                  {/* Hover gradient sweep */}
                  <div className="absolute inset-0 translate-y-[100%] bg-gradient-to-t from-[var(--brand-primary)]/10 to-transparent transition-transform duration-500 ease-out group-hover:translate-y-0" />
                  
                  {/* Animated corner accents */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[var(--brand-primary)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[var(--brand-primary)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                    {client.logoUrl ? (
                      <img
                        src={client.logoUrl}
                        alt={client.name}
                        className="max-h-16 max-w-[80%] object-contain opacity-50 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 drop-shadow-md"
                      />
                    ) : (
                      <span className="text-center text-lg font-black text-[var(--gis-text-muted)] group-hover:text-[var(--brand-primary)] transition-colors duration-300 leading-tight">
                        {client.name}
                      </span>
                    )}
                  </div>
                  
                  {client.website && (
                    <a href={client.website} target="_blank" rel="noopener noreferrer"
                      className="absolute top-4 right-4 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ArrowUpRight className="h-5 w-5 text-[var(--brand-primary)] hover:text-white transition-colors" />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Marquee strip ── */}
      <section className="border-t border-[var(--gis-border)] py-10 overflow-hidden" style={{ background: "var(--gis-surface)" }}>
        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-32"
            style={{ background: "linear-gradient(to right, var(--gis-surface), transparent)" }} aria-hidden="true" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-32"
            style={{ background: "linear-gradient(to left, var(--gis-surface), transparent)" }} aria-hidden="true" />
          <div className="overflow-hidden">
            <div className="gis-marquee-track flex items-center gap-12 whitespace-nowrap">
              {[...(clients ?? []), ...(clients ?? [])].map((client, i) => (
                <span key={`${client.id}-${i}`}
                  className="inline-flex items-center gap-4 text-sm font-bold uppercase tracking-widest"
                  style={{ color: "var(--gis-text-subtle)" }}
                >
                  {client.name}
                  <span style={{ color: "var(--brand-primary)", fontSize: "8px" }}>◆</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}