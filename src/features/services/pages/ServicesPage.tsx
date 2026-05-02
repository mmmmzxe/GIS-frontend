import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useServices } from "@/features/services/api/useServices";
import ServiceCard from "@/components/content/ServiceCard";
import ContentGridSkeleton from "@/components/content/ContentGridSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Flame, Lock, Network, Cpu, LayoutGrid, ArrowRight, Shield } from "lucide-react";
import FadeSection from "@/features/home/components/FadeSection";
import GlowButton from "@/components/ui/GlowButton";
import { useContactPopup } from "@/components/layout/ContactPopup";
import { Link } from "wouter";

import PageHero from "@/shared/components/layout/PageHero";

const FILTER_ICONS: Record<string, React.ElementType> = {
  All:        LayoutGrid,
  CCTV:       Camera,
  Fire:       Flame,
  Access:     Lock,
  Networking: Network,
  Smart:      Cpu,
};
const CATEGORIES = ["All", "CCTV", "Fire", "Access", "Networking", "Smart"];

export default function ServicesPage() {
  const { language, t, dir } = useLanguage();
  const { data: services, isLoading } = useServices(language);
  const [activeFilter, setActiveFilter] = useState("All");
  const popup = useContactPopup();

  const WHY_ITEMS = [
    { num: "15+",  label: language === "ar" ? "عامًا في تسليم الأنظمة الحيوية" : "Years delivering mission-critical systems" },
    { num: "500+", label: language === "ar" ? "تركيب في أكثر من 8 دول" : "Installations across 8+ countries" },
    { num: "24/7", label: language === "ar" ? "ضمان الدعم والصيانة" : "Support & maintenance guarantee" },
    { num: "100%", label: language === "ar" ? "التزام برضا العميل" : "Client satisfaction commitment" },
  ];

  const filtered =
    activeFilter === "All"
      ? services
      : services?.filter((s) =>
          s.title.toLowerCase().includes(activeFilter.toLowerCase())
        );

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">

      <PageHero
        eyebrow={language === "en" ? "What We Do" : "ما نقدمه"}
        title={
          language === "en" ? (
            <>Integrated <span style={{ color: "var(--brand-primary)" }}>Security</span><br />Solutions</>
          ) : (
            <>حلول <span style={{ color: "var(--brand-primary)" }}>أمن</span> متكاملة</>
          )
        }
        description={
          language === "en"
            ? "Comprehensive low-current and smart systems integration for modern critical infrastructure — designed, installed, and maintained by certified engineers."
            : "تكامل متكامل لأنظمة التيار الخفيف والأنظمة الذكية للبنية التحتية الحديثة الحيوية."
        }
        backgroundImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=60"
      >
        <div className="flex flex-wrap gap-4 mt-8">
          <GlowButton variant="primary" size="lg" onClick={popup.open}
            iconRight={<ArrowRight className="h-4 w-4" />}>
            {language === "en" ? "Get a Free Quote" : "احصل على عرض مجاني"}
          </GlowButton>
          <GlowButton variant="ghost" size="lg" as="button">
            <Link href="/projects" className="flex items-center gap-2">
              {language === "en" ? "View Projects" : "مشاريعنا"}
            </Link>
          </GlowButton>
        </div>
      </PageHero>

      {/* ── Stats strip ── */}
      <section className="border-b border-[var(--gis-border)] bg-[var(--gis-bg)] py-14">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-[var(--gis-border)]">
            {WHY_ITEMS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col gap-1 md:pl-8 first:pl-0"
              >
                <span className="text-4xl font-black text-[var(--gis-text)]">
                  {item.num.replace("+", "")}<span style={{ color: "var(--brand-primary)" }}>+</span>
                </span>
                <span className="text-xs text-[var(--gis-text-muted)] leading-snug">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services grid ── */}
      <section className="py-24 mx-auto w-full max-w-[1600px] px-8 md:px-16 lg:px-24">
        <FadeSection className="mb-16">
          <span
            className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em]"
            style={{ color: "var(--brand-primary)" }}
          >
            <span className="h-px w-8" style={{ background: "var(--brand-primary)" }} />
            {language === "en" ? "All Services" : "جميع الخدمات"}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--gis-text)] tracking-tight">
            {language === "en" ? "Our Capabilities" : "قدراتنا"}
          </h2>
        </FadeSection>

        {/* Category filter pills */}
        <div className="mb-12 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => {
            const Icon = FILTER_ICONS[cat] ?? LayoutGrid;
            const active = activeFilter === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
                  active
                    ? "text-[var(--gis-bg)] border-transparent"
                    : "text-[var(--gis-text-muted)] border-[var(--gis-border)]"
                }`}
                style={
                  active
                    ? { background: "var(--brand-primary)", boxShadow: "0 0 20px rgba(211,168,6,0.35)" }
                    : {}
                }
                onMouseEnter={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--brand-primary)";
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--brand-primary)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "";
                    (e.currentTarget as HTMLButtonElement).style.color = "";
                  }
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat}
              </motion.button>
            );
          })}
        </div>

        {isLoading ? (
          <ContentGridSkeleton count={6} itemClassName="rounded-sm overflow-hidden border border-[var(--gis-border)]" />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered?.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ServiceCard service={service} dir={dir} readMoreLabel={t.common.readMore} />
                </motion.div>
              ))}
              {filtered?.length === 0 && (
                <div className="col-span-full py-24 text-center text-[var(--gis-text-muted)] border border-dashed border-[var(--gis-border)] rounded-sm">
                  {language === "ar" ? "لم يتم العثور على خدمات في هذه الفئة." : "No services found in this category."}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* ── CTA band ── */}
      <section
        className="relative py-24 border-t overflow-hidden"
        style={{ background: "var(--gis-surface)", borderColor: "rgba(211,168,6,0.1)" }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, var(--brand-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full opacity-10 blur-3xl"
          style={{ background: "var(--brand-primary)" }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24 text-center">
          <FadeSection>
            <h2 className="text-4xl md:text-6xl font-black text-[var(--gis-text)] mb-6">
              {language === "en" ? (
                <>Need a custom <span style={{ color: "var(--brand-primary)" }}>solution?</span></>
              ) : (
                <>تحتاج حلاً <span style={{ color: "var(--brand-primary)" }}>مخصصاً؟</span></>
              )}
            </h2>
            <p className="text-[var(--gis-text-muted)] mb-10 max-w-lg mx-auto leading-relaxed">
              {language === "en"
                ? "Our engineers will design a tailored security architecture for your facility — at no cost."
                : "سيصمم مهندسونا بنية أمنية مخصصة لمنشأتك — مجاناً."}
            </p>
            <GlowButton variant="primary" size="lg" onClick={popup.open}
              iconRight={<ArrowRight className="h-4 w-4" />}>
              {language === "en" ? "Request Free Consultation" : "طلب استشارة مجانية"}
            </GlowButton>
          </FadeSection>
        </div>
      </section>
    </div>
  );
}