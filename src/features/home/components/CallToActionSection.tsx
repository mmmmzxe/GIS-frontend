import { ArrowRight, PhoneCall, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";
import FadeSection from "./FadeSection";

export default function CallToActionSection() {
  const { dir, language } = useLanguage();

  return (
    <section className="relative overflow-hidden py-32">
      {/* Dark navy bg with cyan gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, var(--gis-surface) 0%, var(--gis-bg) 50%, var(--gis-surface) 100%)",
        }}
      />
      {/* Cyan glow blob */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-10 blur-3xl"
        style={{ background: "var(--brand-primary)" }}
        aria-hidden="true"
      />
      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--brand-primary) 1px, transparent 1px),
            linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />
      {/* Top border line */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-40"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand-primary), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-8 md:px-16 lg:px-24">
        <div className="flex flex-col items-center justify-between gap-14 lg:flex-row">
          <FadeSection className="max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
              <span className="h-px w-8 bg-[var(--brand-primary)]" />
              {language === "en" ? "Get Started" : "ابدأ الآن"}
            </span>
            <h2 className="mb-6 text-5xl font-black leading-tight tracking-tight text-[var(--gis-text)] md:text-6xl">
              {language === "en" ? (
                <>
                  Ready to{" "}
                  <span className="text-[var(--brand-primary)]">Secure</span>
                  <br />
                  Your Facility?
                </>
              ) : (
                <>
                  هل أنت مستعد
                  <br />
                  <span className="text-[var(--brand-primary)]">لتأمين</span> منشأتك؟
                </>
              )}
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-[var(--gis-text-muted)] md:text-lg">
              {language === "en"
                ? "Our experts are ready to design a tailored security and smart systems solution for your specific needs."
                : "خبراؤنا جاهزون لتصميم حل مخصص لأمن ومنظومات ذكية يناسب احتياجاتك المحددة."}
            </p>
          </FadeSection>

          <FadeSection delay={200} className="flex flex-shrink-0 flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-sm bg-[var(--brand-primary)] px-10 py-5 text-sm font-bold tracking-wide text-[var(--gis-bg)] transition-all duration-300 hover:bg-[var(--gis-gold-hover)] gis-glow-pulse"
            >
              <PhoneCall className="h-4 w-4" />
              {language === "en" ? "Get In Touch" : "تواصل معنا"}
              <ArrowRight
                className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${
                  dir === "rtl" ? "rotate-180" : ""
                }`}
              />
            </Link>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-sm border border-[var(--gis-border)] px-10 py-5 text-sm font-bold tracking-wide text-[var(--gis-text-muted)] transition-all duration-300 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
            >
              <MessageSquare className="h-4 w-4" />
              {language === "en" ? "Our Portfolio" : "معرض أعمالنا"}
            </Link>
          </FadeSection>
        </div>
      </div>
    </section>
  );
}