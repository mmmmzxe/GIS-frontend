import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Shield } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";
import { motion } from "framer-motion";
import { useContactPopup } from "@/components/layout/ContactPopup";

// Typewriter words
const EN_WORDS = [
  "Advanced Security Systems",
  "Intelligent Surveillance",
  "Smart Infrastructure",
  "Fire Detection & Safety",
  "Access Control Solutions",
];
const AR_WORDS = [
  "أنظمة الأمن المتقدمة",
  "المراقبة الذكية",
  "البنية التحتية الذكية",
  "الكشف عن الحريق",
  "التحكم في الوصول",
];

function TypewriterText({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (paused) {
      timeout = setTimeout(() => {
        setDeleting(true);
        setPaused(false);
      }, 2200);
    } else if (deleting) {
      if (displayed.length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        timeout = setTimeout(() => setDisplayed((d) => d.slice(0, -1)), 32);
      }
    } else {
      if (displayed.length === current.length) {
        setPaused(true);
      } else {
        timeout = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          55
        );
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, paused, index, words]);

  return (
    <span>
      {displayed}
      <span className="gis-cursor-blink text-[var(--brand-primary)]">|</span>
    </span>
  );
}

/* ── Radar SVG overlay ─────────────────────────────────── */
function RadarOverlay() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      <div className="relative w-[600px] h-[600px] opacity-20 md:opacity-25 lg:opacity-30">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          aria-hidden="true"
        >
          {/* Concentric rings */}
          {[90, 70, 50, 30].map((r) => (
            <circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke="var(--brand-primary)"
              strokeWidth="0.4"
              strokeDasharray="2 4"
            />
          ))}
          {/* Cross hairs */}
          <line x1="100" y1="10" x2="100" y2="190" stroke="var(--brand-primary)" strokeWidth="0.3" />
          <line x1="10" y1="100" x2="190" y2="100" stroke="var(--brand-primary)" strokeWidth="0.3" />
          {/* Sweep sector */}
          <g className="gis-radar-sweep" style={{ transformOrigin: "100px 100px" }}>
            <path
              d="M100,100 L100,10 A90,90 0 0,1 170,55 Z"
              fill="url(#radarGrad)"
              opacity="0.6"
            />
          </g>
          {/* Blip dots */}
          <circle cx="130" cy="68" r="2" fill="var(--brand-primary)" opacity="0.9" />
          <circle cx="75" cy="125" r="1.5" fill="var(--brand-primary)" opacity="0.7" />
          <circle cx="148" cy="115" r="1.2" fill="var(--brand-primary)" opacity="0.5" />
          {/* Pulsing rings */}
          <circle
            cx="100"
            cy="100"
            r="40"
            fill="none"
            stroke="var(--brand-primary)"
            strokeWidth="0.6"
            className="gis-radar-ring"
          />
          <circle
            cx="100"
            cy="100"
            r="60"
            fill="none"
            stroke="var(--brand-primary)"
            strokeWidth="0.4"
            className="gis-radar-ring gis-radar-ring-2"
          />
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="var(--brand-primary)"
            strokeWidth="0.3"
            className="gis-radar-ring gis-radar-ring-3"
          />
          <defs>
            <radialGradient id="radarGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

/* ── Scan line ─────────────────────────────────────────── */
function ScanLine() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden z-[1]"
      aria-hidden="true"
    >
      <div
        className="gis-scan-line absolute left-0 right-0 h-px opacity-20"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--brand-primary) 40%, var(--brand-primary) 60%, transparent 100%)",
        }}
      />
    </div>
  );
}

/* ── Tech grid overlay ─────────────────────────────────── */
function TechGrid() {
  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage: `
          linear-gradient(to right, var(--brand-primary) 1px, transparent 1px),
          linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }}
      aria-hidden="true"
    />
  );
}

/* ── Main ─────────────────────────────────────────────── */
export default function HeroSection() {
  const { dir, language } = useLanguage();
  const popup = useContactPopup();
  const heroRef = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    const updateScrollProgress = () => {
      const section = heroRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(rect.height, 1);
      setScrollProgress(Math.min(Math.max(-rect.top / distance, 0), 1));
    };
    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  const heroOpacity = 1 - Math.min(scrollProgress / 0.65, 1);
  const heroParallax = `translate3d(0, ${scrollProgress * 28}%, 0)`;

  const words = language === "en" ? EN_WORDS : AR_WORDS;

  return (
    <section ref={heroRef} className="relative h-screen min-h-[720px] overflow-hidden bg-[var(--gis-bg)]">
      {/* BG image with parallax */}
      <div style={{ transform: heroParallax }} className="absolute inset-0 z-0 will-change-transform">
        <div
          className="h-[120%] w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=85)",
          }}
        />
        {/* Deep dark overlay for navy feel */}
        <div className="absolute inset-0 bg-[var(--gis-bg)]/75" />
        <div className="absolute inset-0 scrim-hero-r" />
        <div className="absolute inset-0 scrim-hero-t" />
      </div>

      {/* Animated overlays */}
      <TechGrid />
      <ScanLine />
      <RadarOverlay />

      {/* Content */}
      <div
        style={{ opacity: heroOpacity }}
        className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center px-8 md:px-16 lg:px-24"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-[var(--brand-primary)]">
            <Shield className="h-3.5 w-3.5" />
            {language === "en"
              ? "Global Integrated Systems"
              : "جي آي إس — الأنظمة المتكاملة العالمية"}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="mb-6 max-w-5xl text-[clamp(2.8rem,7.5vw,7.5rem)] font-black leading-[0.92] tracking-[-0.03em] text-[var(--gis-text-on-image)]"
        >
          {language === "en" ? (
            <>
              <span className="text-[var(--brand-primary)]">Securing</span> the<br />
              Future of<br />
              Infrastructure.
            </>
          ) : (
            <>
              <span className="text-[var(--brand-primary)]">نحمي</span><br />
              مستقبل<br />
              البنية التحتية.
            </>
          )}
        </motion.h1>

        {/* Typewriter line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isMounted ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mb-6 text-lg font-semibold tracking-wide text-[var(--brand-primary)] md:text-xl h-8"
        >
          <TypewriterText words={words} />
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
          className="mb-12 max-w-xl text-base leading-relaxed text-[var(--gis-text-muted-on-image)] md:text-lg"
        >
          {language === "en"
            ? "Premium low-current & smart systems integrator serving governments, enterprises, and critical infrastructure across the Middle East."
            : "متكامل أنظمة التيار الخفيف والأنظمة الذكية يخدم الحكومات والمؤسسات والبنى التحتية الحيوية في الشرق الأوسط."}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
          className="flex flex-wrap gap-4"
        >
          {/* Primary — Explore Solutions */}
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/services"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-sm bg-[var(--brand-primary)] px-8 py-4 text-sm font-bold tracking-wide text-[var(--gis-bg)] transition-all duration-300 gis-glow-pulse"
            >
              {/* Shimmer sweep on hover */}
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
              {language === "en" ? "Explore Solutions" : "استكشف الحلول"}
              <ArrowRight
                className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${dir === "rtl" ? "rotate-180" : ""}`}
              />
            </Link>
          </motion.div>

          {/* Secondary — View Projects */}
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-sm border border-[var(--gis-border-on-image)] px-8 py-4 text-sm font-semibold tracking-wide text-[var(--gis-text-on-image)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
            >
              {language === "en" ? "View Projects" : "مشاريعنا"}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          {/* Tertiary — Get In Touch (opens popup) */}
          <motion.button
            onClick={popup.open}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group inline-flex items-center gap-3 rounded-sm px-8 py-4 text-sm font-semibold tracking-wide text-[var(--brand-primary)] backdrop-blur-sm transition-all duration-300 hover:text-white"
            style={{
              border: "1px solid rgba(211,168,6,0.35)",
              background: "rgba(211,168,6,0.08)",
            }}
          >
            <Shield className="h-4 w-4 gis-icon-pulse" />
            {language === "en" ? "Get In Touch" : "تواصل معنا"}
          </motion.button>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isMounted ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--gis-text-subtle-on-image)]">
          Scroll
        </span>
        <div className="gis-hero-bob">
          <ChevronDown className="h-5 w-5 text-[var(--brand-primary)]" />
        </div>
      </motion.div>

      {/* Bottom stats band */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <div className="flex flex-wrap items-end gap-10 border-t border-[var(--gis-border-on-image)] pb-12 pt-6">
            {[
              { num: "15+", label: language === "en" ? "Years Experience" : "سنوات خبرة" },
              { num: "500+", label: language === "en" ? "Projects Delivered" : "مشروع منجز" },
              { num: "120+", label: language === "en" ? "Enterprise Clients" : "عميل مؤسسي" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isMounted ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 1 + i * 0.13 }}
                className="flex flex-col"
              >
                <span className="text-3xl font-black leading-none text-[var(--gis-text-on-image)] md:text-4xl">
                  {stat.num.replace("+", "")}
                  <span className="text-[var(--brand-primary)]">+</span>
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--gis-text-muted-on-image)]">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}