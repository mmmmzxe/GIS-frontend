import type { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import PageShell from "@/shared/components/layout/PageShell";
import { motion } from "framer-motion";

interface DetailPageLayoutProps {
  backHref: string;
  backLabel: ReactNode;
  dir: "ltr" | "rtl";
  hero: ReactNode;
  children: ReactNode;
  className?: string;
  heroSectionClassName?: string;
  heroContainerClassName?: string;
  contentSectionClassName?: string;
  contentContainerClassName?: string;
}

export default function DetailPageLayout({
  backHref,
  backLabel,
  dir,
  hero,
  children,
  className,
  heroSectionClassName,
  heroContainerClassName,
  contentSectionClassName,
  contentContainerClassName,
}: DetailPageLayoutProps) {
  return (
    <PageShell className={className}>
      {/* Hero */}
      <section
        className={cn(
          "relative pt-40 pb-24 overflow-hidden border-b",
          heroSectionClassName
        )}
        style={{
          borderColor: "var(--gis-border)",
          background: "var(--gis-surface)",
        }}
      >
        {/* Decorative grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--brand-primary) 1px, transparent 1px),
              linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
          aria-hidden="true"
        />
        {/* Top cyan line */}
        <div
          className="absolute top-0 left-0 right-0 h-px opacity-40"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--brand-primary), transparent)",
          }}
        />

        <div
          className={cn(
            "relative z-10 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24",
            heroContainerClassName
          )}
        >
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm text-[var(--gis-text-muted)] hover:text-[var(--brand-primary)] transition-colors mb-10"
          >
            <ArrowLeft
              className={cn("h-4 w-4", dir === "rtl" && "rotate-180")}
            />
            {backLabel}
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {hero}
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className={cn("py-24 bg-[var(--gis-bg)]", contentSectionClassName)}>
        <div
          className={cn(
            "mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24",
            contentContainerClassName
          )}
        >
          {children}
        </div>
      </section>
    </PageShell>
  );
}