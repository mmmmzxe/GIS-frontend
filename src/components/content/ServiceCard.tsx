import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import type { ServiceSummary } from "@/features/services/model/serviceSummary";
import { motion } from "framer-motion";

interface ServiceCardProps {
  service: ServiceSummary;
  dir: "ltr" | "rtl";
  readMoreLabel: string;
}

export default function ServiceCard({ service, dir, readMoreLabel }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative rounded-sm overflow-hidden bg-[var(--gis-surface)] border border-[var(--gis-border)] flex flex-col transition-all duration-500 hover:border-[var(--brand-primary)]/50"
      style={{ boxShadow: "none" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 0 30px rgba(211,168,6,0.12)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px origin-left scale-x-0 bg-[var(--brand-primary)] transition-transform duration-500 group-hover:scale-x-100" />

      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-[var(--gis-surface-2)]">
        {service.imageUrl ? (
          <img
            src={service.imageUrl}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/10 to-transparent" />
        )}
        <div className="absolute inset-0 scrim-card-t" />
      </div>

      {/* Body */}
      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-xl font-black mb-3 text-[var(--gis-text)] tracking-tight transition-colors duration-300 group-hover:text-[var(--brand-primary)]">
          {service.title}
        </h3>
        <p className="text-sm text-[var(--gis-text-muted)] mb-8 flex-1 leading-relaxed">
          {service.description}
        </p>
        <Link
          href={`/services/${service.id}`}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gis-text-subtle)] transition-colors duration-300 group-hover:text-[var(--brand-primary)]"
        >
          {readMoreLabel}
          <ArrowRight
            className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 ${
              dir === "rtl" ? "rotate-180" : ""
            }`}
          />
        </Link>
      </div>
    </motion.div>
  );
}