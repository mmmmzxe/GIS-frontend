import {
  Shield, Target, Eye, Users, Award, Zap, CheckCircle2,
  ArrowRight, Building, Globe2, Clock, HeartHandshake,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { motion } from "framer-motion";
import FadeSection from "@/features/home/components/FadeSection";
import GlowButton from "@/components/ui/GlowButton";
import { useContactPopup } from "@/components/layout/ContactPopup";

/* ── Timeline step ──────────────────────────────────────── */
function TimelineStep({
  year,
  title,
  desc,
  delay = 0,
}: {
  year: string;
  title: string;
  desc: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-14"
    >
      {/* Dot */}
      <div
        className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--brand-primary)] text-[10px] font-black"
        style={{ background: "var(--gis-bg)", color: "var(--brand-primary)" }}
      >
        {year}
      </div>
      {/* Line */}
      <div className="absolute left-4 top-9 bottom-0 w-px" style={{ background: "var(--gis-border)" }} />

      <h4 className="text-base font-black text-[var(--gis-text)] mb-1">{title}</h4>
      <p className="text-sm text-[var(--gis-text-muted)] leading-relaxed">{desc}</p>
    </motion.div>
  );
}

/* ── Value card ─────────────────────────────────────────── */
function ValueCard({
  icon: Icon,
  title,
  desc,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] p-8 transition-all duration-500 hover:border-[var(--brand-primary)]/50 overflow-hidden"
      style={{ boxShadow: "none" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(211,168,6,0.1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-px origin-left scale-x-0 bg-[var(--brand-primary)] transition-transform duration-500 group-hover:scale-x-100" />
      {/* Icon glow bg */}
      <div
        className="absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20"
        style={{ background: "var(--brand-primary)" }}
        aria-hidden="true"
      />

      <div
        className="mb-6 flex h-14 w-14 items-center justify-center rounded-sm transition-all duration-300 group-hover:scale-110"
        style={{
          background: "rgba(211,168,6,0.10)",
          border: "1px solid rgba(211,168,6,0.25)",
        }}
      >
        <Icon className="h-6 w-6" style={{ color: "var(--brand-primary)" }} />
      </div>
      <h3 className="mb-3 text-lg font-black text-[var(--gis-text)] transition-colors duration-300 group-hover:text-[var(--brand-primary)]">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-[var(--gis-text-muted)]">{desc}</p>
    </motion.div>
  );
}

const VALUES = [
  {
    icon: Shield,
    title: "Uncompromising Quality",
    desc: "We partner with top-tier global manufacturers and adhere to the highest international standards in every installation.",
  },
  {
    icon: Users,
    title: "Expert Engineering",
    desc: "Our certified engineers bring decades of collective experience designing complex low-current and smart systems.",
  },
  {
    icon: Target,
    title: "End-to-End Delivery",
    desc: "From initial consultation and design to installation, testing, and ongoing maintenance — we handle it all.",
  },
  {
    icon: Award,
    title: "ISO Certified",
    desc: "ISO 9001:2015 certified quality management systems ensure every project meets global benchmarks.",
  },
  {
    icon: Zap,
    title: "Technology-Driven",
    desc: "We continuously evaluate and adopt emerging technologies to provide future-proof solutions.",
  },
  {
    icon: HeartHandshake,
    title: "Long-term Partnership",
    desc: "We build lasting relationships with clients — offering maintenance contracts and 24/7 technical support.",
  },
];

const TIMELINE = [
  { year: "10", title: "Founded in Riyadh", desc: "GIS established as a low-current systems integrator with a focus on government and commercial sectors." },
  { year: "14", title: "Regional Expansion", desc: "Extended operations to UAE, Kuwait, and Egypt, completing landmark projects for national entities." },
  { year: "17", title: "ISO 9001 Certification", desc: "Achieved international quality management certification, reinforcing our commitment to excellence." },
  { year: "21", title: "NEOM Partnership", desc: "Selected as a strategic technology partner for smart infrastructure in the NEOM giga-project." },
  { year: "25", title: "500+ Projects Milestone", desc: "Crossed 500 successfully delivered projects across 8 countries with 120+ enterprise clients." },
];

const STATS = [
  { num: "15+", label: "Years of Excellence", icon: Clock },
  { num: "500+", label: "Projects Delivered",  icon: Building },
  { num: "120+", label: "Enterprise Clients",  icon: Users },
  { num: "8",    label: "Countries Served",    icon: Globe2 },
];

import PageHero from "@/shared/components/layout/PageHero";

export default function AboutPage() {
  const { language } = useLanguage();
  const popup = useContactPopup();

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">
      <PageHero
        eyebrow={language === "en" ? "Our Story" : "قصتنا"}
        title={
          language === "en" ? (
            <>Building <span style={{ color: "var(--brand-primary)" }}>Trust</span><br />Through Technology</>
          ) : (
            <>بناء <span style={{ color: "var(--brand-primary)" }}>الثقة</span><br />عبر التكنولوجيا</>
          )
        }
        description={
          language === "en"
            ? "Global Integrated Systems (GIS) is a premier security and smart systems integrator with 15+ years protecting critical infrastructure across the Middle East."
            : "الأنظمة المتكاملة العالمية (GIS) شركة رائدة في تكامل أنظمة الأمن والذكاء، تحمي البنى التحتية الحيوية في منطقة الشرق الأوسط منذ أكثر من 15 عامًا."
        }
        backgroundImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=60"
      >
        <div className="flex flex-wrap gap-4 mt-8">
          <GlowButton variant="primary" size="lg"
            onClick={popup.open}
            iconRight={<ArrowRight className="h-4 w-4" />}
          >
            {language === "en" ? "Work With Us" : "اعمل معنا"}
          </GlowButton>
          <GlowButton variant="ghost" size="lg">
            {language === "en" ? "Download Profile" : "تحميل الملف"}
          </GlowButton>
        </div>
      </PageHero>

      {/* ── Stats band ── */}
      <section className="border-b border-[var(--gis-border)] bg-[var(--gis-bg)] py-16">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col"
              >
                <span className="text-5xl font-black leading-none text-[var(--gis-text)] mb-1">
                  {s.num.replace("+", "")}<span style={{ color: "var(--brand-primary)" }}>+</span>
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--gis-text-muted)] border-t border-[var(--gis-border)] pt-3 mt-3">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission / Vision ── */}
      <section className="py-28">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Target,
                label: language === "en" ? "Mission" : "المهمة",
                text: "To provide state-of-the-art, reliable, and integrated security and low-current solutions that empower organizations to operate safely and efficiently.",
              },
              {
                icon: Eye,
                label: language === "en" ? "Vision" : "الرؤية",
                text: "To be the region's most trusted partner for critical infrastructure systems, recognized for unwavering commitment to quality, innovation, and technical excellence.",
              },
            ].map(({ icon: Icon, label, text }, i) => (
              <FadeSection key={label} delay={i * 120}>
                <div className="group relative rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] p-10 h-full overflow-hidden transition-all duration-500 hover:border-[var(--brand-primary)]/40">
                  <div className="absolute top-0 left-0 right-0 h-px origin-left scale-x-0 bg-[var(--brand-primary)] transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-sm"
                    style={{ background: "rgba(211,168,6,0.10)", border: "1px solid rgba(211,168,6,0.25)" }}
                  >
                    <Icon className="h-6 w-6" style={{ color: "var(--brand-primary)" }} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)] mb-3 block">
                    {label}
                  </span>
                  <p className="text-base leading-relaxed text-[var(--gis-text-muted)]">{text}</p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline + Image ── */}
      <section className="py-24 border-y border-[var(--gis-border)] bg-[var(--gis-surface)]">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <FadeSection>
                <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
                  <span className="h-px w-8 bg-[var(--brand-primary)]" />
                  {language === "en" ? "Our Journey" : "رحلتنا"}
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-[var(--gis-text)] leading-tight tracking-tight mb-12">
                  {language === "en" ? (
                    <>15 Years of<br /><span style={{ color: "var(--brand-primary)" }}>Innovation</span></>
                  ) : (
                    <>15 عامًا من<br /><span style={{ color: "var(--brand-primary)" }}>الابتكار</span></>
                  )}
                </h2>
              </FadeSection>
              <div className="flex flex-col gap-10 relative">
                {TIMELINE.map((item, i) => (
                  <TimelineStep key={item.year} {...item} delay={i * 0.1} />
                ))}
              </div>
            </div>
            <FadeSection delay={200}>
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-[var(--gis-border)]">
                <img
                  src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80"
                  alt="GIS team at work"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--gis-bg)]/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-3 rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)]/90 backdrop-blur-sm p-4">
                    <CheckCircle2 className="h-5 w-5 text-[var(--brand-primary)] flex-shrink-0" />
                    <span className="text-sm font-semibold text-[var(--gis-text)]">
                      ISO 9001:2015 Quality Certified
                    </span>
                  </div>
                </div>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── Why GIS ── */}
      <section className="py-28">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <FadeSection className="mb-20">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
              <span className="h-px w-8 bg-[var(--brand-primary)]" />
              {language === "en" ? "Why Choose GIS" : "لماذا GIS"}
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-[var(--gis-text)] leading-tight tracking-tight max-w-2xl">
              {language === "en" ? (
                <>The Standard for<br /><span style={{ color: "var(--brand-primary)" }}>Critical Systems</span></>
              ) : (
                <>المعيار للأنظمة<br /><span style={{ color: "var(--brand-primary)" }}>الحيوية</span></>
              )}
            </h2>
          </FadeSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <ValueCard key={v.title} {...v} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA band ── */}
      <section className="relative py-24 border-t border-[var(--gis-border)] overflow-hidden" style={{ background: "var(--gis-surface)" }}>
        <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(to right, var(--brand-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10 blur-3xl"
          style={{ background: "var(--brand-primary)" }} aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24 text-center">
          <FadeSection>
            <h2 className="text-4xl md:text-6xl font-black text-[var(--gis-text)] mb-6">
              {language === "en" ? (
                <>Ready to work with <span style={{ color: "var(--brand-primary)" }}>GIS?</span></>
              ) : (
                <>هل أنت مستعد للعمل مع <span style={{ color: "var(--brand-primary)" }}>GIS؟</span></>
              )}
            </h2>
            <p className="text-[var(--gis-text-muted)] mb-10 max-w-xl mx-auto leading-relaxed">
              {language === "en"
                ? "Contact our experts today for a free consultation and tailored security assessment."
                : "تواصل مع خبرائنا اليوم للحصول على استشارة مجانية وتقييم أمني مخصص."}
            </p>
            <GlowButton variant="primary" size="lg" onClick={popup.open}
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              {language === "en" ? "Get a Free Consultation" : "احصل على استشارة مجانية"}
            </GlowButton>
          </FadeSection>
        </div>
      </section>
    </div>
  );
}