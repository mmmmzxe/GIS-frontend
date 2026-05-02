import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";
import { aboutTeaserContent } from "@/features/home/content/aboutTeaserContent";
import FadeSection from "./FadeSection";
import { motion } from "framer-motion";

export default function AboutTeaserSection() {
  const { dir, language } = useLanguage();
  const isEnglish = language === "en";
  const titleLines = isEnglish
    ? aboutTeaserContent.title.en
    : aboutTeaserContent.title.ar;
  const features = isEnglish
    ? aboutTeaserContent.features.en
    : aboutTeaserContent.features.ar;

  return (
    <section className="mx-auto w-full max-w-[1600px] px-8 py-32 md:px-16 lg:px-24">
      <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
        {/* Image column */}
        <FadeSection>
          <div className="relative">
            {/* Decorative cyan frame */}
            <div
              className="absolute -inset-3 rounded-sm opacity-20 blur-sm"
              style={{
                background:
                  "linear-gradient(135deg, var(--brand-primary), transparent 60%)",
              }}
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src={aboutTeaserContent.image.src}
                alt={aboutTeaserContent.image.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--gis-bg)]/60 to-transparent" />
              {/* Scan line on image */}
              <div
                className="absolute left-0 right-0 h-px opacity-30 pointer-events-none"
                style={{
                  top: "40%",
                  background:
                    "linear-gradient(90deg, transparent, var(--brand-primary), transparent)",
                }}
              />
            </div>

            {/* Years badge */}
            <div
              className="absolute -bottom-6 -right-6 rounded-sm px-8 py-6 shadow-2xl"
              style={{
                background: "var(--brand-primary)",
                boxShadow: "0 0 40px rgba(211,168,6,0.4)",
              }}
            >
              <span className="block text-4xl font-black leading-none text-[var(--gis-bg)]">
                {aboutTeaserContent.yearsBadge.value}
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--gis-bg)]/80">
                {isEnglish
                  ? aboutTeaserContent.yearsBadge.label.en
                  : aboutTeaserContent.yearsBadge.label.ar}
              </span>
            </div>

            {/* Corner accent lines */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[var(--brand-primary)] opacity-60" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[var(--brand-primary)] opacity-60" />
          </div>
        </FadeSection>

        {/* Text column */}
        <div className="flex flex-col gap-6">
          <FadeSection delay={100}>
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
              <span className="h-px w-8 bg-[var(--brand-primary)]" />
              {isEnglish
                ? aboutTeaserContent.eyebrow.en
                : aboutTeaserContent.eyebrow.ar}
            </span>
          </FadeSection>

          <FadeSection delay={180}>
            <h2 className="text-4xl font-black leading-tight tracking-tight text-[var(--gis-text)] md:text-6xl">
              {isEnglish ? (
                <>
                  {titleLines[0]}
                  <br />
                  {titleLines[1]}
                  <br />
                  <span className="text-[var(--brand-primary)]">{titleLines[2]}</span>
                </>
              ) : (
                <>
                  {titleLines[0]}
                  <br />
                  {titleLines[1]}
                  <br />
                  <span className="text-[var(--brand-primary)]">{titleLines[2]}</span>
                </>
              )}
            </h2>
          </FadeSection>

          <FadeSection delay={250}>
            <p className="max-w-lg text-base leading-relaxed text-[var(--gis-text-muted)] md:text-lg">
              {isEnglish
                ? aboutTeaserContent.description.en
                : aboutTeaserContent.description.ar}
            </p>
          </FadeSection>

          <FadeSection delay={320}>
            <div className="flex flex-col gap-3 pt-2">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-center gap-4"
                >
                  <CheckCircle2
                    className="h-4 w-4 flex-shrink-0"
                    style={{ color: "var(--brand-primary)" }}
                  />
                  <span className="text-sm text-[var(--gis-text-muted)]">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </FadeSection>

          <FadeSection delay={420}>
            <Link
              href="/about"
              className="group mt-4 inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-[var(--gis-text)] transition-colors hover:text-[var(--brand-primary)]"
            >
              {isEnglish
                ? aboutTeaserContent.storyLinkLabel.en
                : aboutTeaserContent.storyLinkLabel.ar}
              <span className="h-px w-8 bg-[var(--gis-border)] transition-all duration-300 group-hover:w-16 group-hover:bg-[var(--brand-primary)]" />
              <ArrowRight
                className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`}
              />
            </Link>
          </FadeSection>
        </div>
      </div>
    </section>
  );
}