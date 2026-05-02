import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function AnimatedCounter({
  to,
  duration = 2.2,
  suffix = "",
}: {
  to: number;
  duration?: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useScrollReveal<HTMLDivElement>({ threshold: 0.5 });
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          function frame(now: number) {
            const progress = Math.min((now - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * to));
            if (progress < 1) requestAnimationFrame(frame);
            else setCount(to);
          }
          requestAnimationFrame(frame);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [to, duration, ref]);

  return (
    <div ref={ref} className="inline-block tabular-nums">
      {count}
      <span className="text-[var(--brand-primary)]">{suffix}</span>
    </div>
  );
}

export default function NumbersBand() {
  const { language } = useLanguage();

  const stats = [
    { num: 15,  suffix: "+", label: language === "en" ? "Years of Excellence" : "سنوات من التميز" },
    { num: 500, suffix: "+", label: language === "en" ? "Projects Delivered"  : "مشروع منجز" },
    { num: 120, suffix: "+", label: language === "en" ? "Enterprise Clients"  : "عميل مؤسسي" },
    { num: 8,   suffix: "",  label: language === "en" ? "Countries Served"    : "دول نخدمها" },
  ];

  return (
    <section className="relative overflow-hidden border-y border-[var(--gis-border)] bg-[var(--gis-surface)] py-20">
      {/* Subtle grid bg */}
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
      {/* Horizontal scan line */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 opacity-10"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--brand-primary) 30%, var(--brand-primary) 70%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-start"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <span className="mb-1 text-[clamp(3rem,6vw,5rem)] font-black leading-none tracking-tight text-[var(--gis-text)]">
                <AnimatedCounter to={stat.num} suffix={stat.suffix} />
              </span>
              <span className="mt-3 border-t border-[var(--gis-border)] pt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gis-text-muted)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}