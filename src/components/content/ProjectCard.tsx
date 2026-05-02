import { Link } from "wouter";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectSummary } from "@/features/projects/model/projectSummary";
import { motion } from "framer-motion";

interface ProjectCardProps {
  project: ProjectSummary;
  dir: "ltr" | "rtl";
  readMoreLabel: string;
}

export default function ProjectCard({ project, dir, readMoreLabel }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="block h-full">
      <motion.div
        className="group relative overflow-hidden rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] transition-all duration-500"
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(211,168,6,0.15)";
          (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(211,168,6,0.5)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
          (e.currentTarget as HTMLDivElement).style.borderColor = "";
        }}
      >
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--gis-surface-2)] to-[var(--gis-bg)]" />
          )}
          <div className="absolute inset-0 scrim-card-t" />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span
              className="inline-block rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-widest text-[var(--gis-bg)]"
              style={{ background: "var(--brand-primary)" }}
            >
              {project.category}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-8">
          <h3
            className="text-xl font-black mb-2 text-[var(--gis-text)] tracking-tight transition-colors duration-300 group-hover:text-[var(--brand-primary)]"
          >
            {project.title}
          </h3>
          {project.location && (
            <div className="flex items-center gap-1.5 mb-4 text-xs text-[var(--gis-text-muted)]">
              <MapPin className="h-3.5 w-3.5" style={{ color: "var(--brand-primary)" }} />
              {project.location}
            </div>
          )}
          <div
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gis-text-subtle)] transition-colors duration-300 group-hover:text-[var(--brand-primary)]"
          >
            {readMoreLabel}
            <ArrowRight
              className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 ${
                dir === "rtl" ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
          style={{ background: "var(--brand-primary)" }}
        />
      </motion.div>
    </Link>
  );
}