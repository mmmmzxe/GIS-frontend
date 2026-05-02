import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface PageHeroProps {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
  containerClassName?: string;
  contentClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  eyebrow?: string;
  backgroundImage?: string;
}

export default function PageHero({
  title,
  description,
  children,
  align = "left",
  className,
  containerClassName,
  contentClassName,
  titleClassName,
  descriptionClassName,
  eyebrow,
  backgroundImage,
}: PageHeroProps) {
  const isCentered = align === "center";
  const ref = useScrollReveal<HTMLElement>({ threshold: 0.05 });

  return (
    <section
      ref={ref}
      className={cn(
        "relative pt-48 pb-32 overflow-hidden flex items-center",
        className
      )}
      style={{ background: "var(--gis-bg)" }}
    >
      {/* Background image with parallax/fade */}
      {backgroundImage && (
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.15,
          }}
        />
      )}

      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-[var(--gis-bg)]/80 to-[var(--gis-bg)]" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[var(--gis-bg)] via-transparent to-[var(--gis-bg)]/30" />

      {/* Animated Red/Yellow Glow Blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[60%] bg-[var(--brand-primary)] opacity-[0.08] blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[50%] bg-[var(--brand-secondary)] opacity-[0.05] blur-[120px] rounded-full animate-pulse delay-700" />

      {/* Grid Pattern with Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03] z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--brand-primary) 1px, transparent 1px),
            linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Top Brand Accent Line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] z-20"
        style={{
          background: "linear-gradient(90deg, transparent, var(--brand-primary) 50%, transparent)",
        }}
      />

      <div className={cn("relative z-10 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24 w-full", containerClassName)}>
        <div
          className={cn(
            "max-w-4xl",
            isCentered && "mx-auto text-center",
            contentClassName
          )}
        >
          {eyebrow && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em]"
            >
              <span className="h-px w-12 bg-[var(--brand-primary)]" />
              <span className="text-[var(--brand-primary)] brightness-125">{eyebrow}</span>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={cn(
              "text-5xl md:text-7xl lg:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-white uppercase italic",
              titleClassName
            )}
          >
            {title}
          </motion.h1>

          {description && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p
                className={cn(
                  "text-xl md:text-2xl text-[var(--gis-text-muted)] leading-relaxed max-w-2xl font-medium",
                  descriptionClassName
                )}
              >
                {description}
              </p>
            </motion.div>
          )}

          {children && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-12"
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}