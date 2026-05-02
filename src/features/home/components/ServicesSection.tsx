import { useRef, useState } from "react";
import { ArrowUpRight, Camera, Flame, Lock, Network, Cpu } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";
import { servicesSectionContent } from "@/features/home/content/servicesSectionContent";
import FadeSection from "./FadeSection";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const SERVICE_ICONS: Record<string, React.ElementType> = {
  cctv:    Camera,
  fire:    Flame,
  access:  Lock,
  network: Network,
  smart:   Cpu,
};

const ACCENT_COLORS: Record<string, string> = {
  cctv:    "var(--brand-primary)",
  fire:    "#e85d04",
  access:  "var(--brand-primary)",
  network: "var(--brand-primary)",
  smart:   "var(--brand-primary)",
};

/* 3-D tilt card */
function ServiceTiltCard({
  service,
  isEnglish,
}: {
  service: (typeof servicesSectionContent.panels)[number];
  isEnglish: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 25,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  const Icon = SERVICE_ICONS[service.key] ?? Cpu;
  const accent = ACCENT_COLORS[service.key] ?? "var(--brand-primary)";

  return (
    <motion.div
      ref={cardRef}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative cursor-pointer rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] overflow-hidden transition-all duration-500 hover:border-[var(--brand-primary)]/40"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Hover glow bg */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${accent}18 0%, transparent 70%)`,
        }}
      />

      {/* Top border accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
        style={{ background: accent }}
      />

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={isEnglish ? service.title.en : service.title.ar}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 scrim-card-t" />

        {/* Icon badge */}
        <div
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-sm backdrop-blur-sm transition-all duration-300 group-hover:scale-110"
          style={{
            background: `${accent}22`,
            border: `1px solid ${accent}44`,
          }}
        >
          <Icon
            className="h-5 w-5 gis-icon-pulse"
            style={{ color: accent }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <h3
          className="mb-3 text-xl font-black tracking-tight transition-colors duration-300 group-hover:text-[var(--brand-primary)]"
          style={{ color: "var(--gis-text)" }}
        >
          {isEnglish ? service.title.en : service.title.ar}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--gis-text-muted)] mb-6 line-clamp-3">
          {isEnglish ? service.description.en : service.description.ar}
        </p>

        {/* Explore link */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors duration-300"
          style={{ color: hovered ? accent : "var(--gis-text-subtle)" }}
        >
          <span>{isEnglish ? "Explore" : "استكشف"}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const titleLines = isEnglish
    ? servicesSectionContent.title.en
    : servicesSectionContent.title.ar;

  return (
    <section className="mx-auto w-full max-w-[1600px] px-8 py-32 md:px-16 lg:px-24">
      <FadeSection className="mb-20">
        <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
          <span className="h-px w-8 bg-[var(--brand-primary)]" />
          {isEnglish ? servicesSectionContent.eyebrow.en : servicesSectionContent.eyebrow.ar}
        </span>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl text-5xl font-black leading-tight tracking-tight text-[var(--gis-text)] md:text-7xl">
            {isEnglish ? (
              <>
                {titleLines[0]}<br />
                <span className="text-[var(--brand-primary)]">{titleLines[1]}</span>{" "}
                {titleLines[2]}
              </>
            ) : (
              <>
                {titleLines[0]}<br />
                <span className="text-[var(--brand-primary)]">{titleLines[1]}</span>
              </>
            )}
          </h2>
          <Link
            href="/services"
            className="group inline-flex self-start items-center gap-2 text-sm font-semibold tracking-wide text-[var(--gis-text-muted)] transition-colors hover:text-[var(--brand-primary)] md:self-auto"
          >
            {isEnglish
              ? servicesSectionContent.linkLabel.en
              : servicesSectionContent.linkLabel.ar}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </FadeSection>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {servicesSectionContent.panels.map((service, i) => (
          <FadeSection key={service.key} delay={i * 80}>
            <Link href={service.href} className="block h-full">
              <ServiceTiltCard service={service} isEnglish={isEnglish} />
            </Link>
          </FadeSection>
        ))}
      </div>
    </section>
  );
}