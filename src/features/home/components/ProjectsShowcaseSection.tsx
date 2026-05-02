import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ProjectSummary } from "@/features/projects/model/projectSummary";
import FadeSection from "./FadeSection";
import { motion } from "framer-motion";

interface ProjectsShowcaseSectionProps {
  projects: ProjectSummary[];
}

export default function ProjectsShowcaseSection({
  projects,
}: ProjectsShowcaseSectionProps) {
  const { language } = useLanguage();

  if (projects.length === 0) return null;

  return (
    <section className="border-y border-[var(--gis-border)] bg-[var(--gis-surface)] py-32">
      <div className="mx-auto w-full max-w-[1600px] px-8 md:px-16 lg:px-24">
        <FadeSection className="mb-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
                <span className="h-px w-8 bg-[var(--brand-primary)]" />
                {language === "en" ? "Featured Work" : "مشاريع مميزة"}
              </span>
              <h2 className="text-5xl font-black leading-tight tracking-tight text-[var(--gis-text)] md:text-7xl">
                {language === "en" ? (
                  <>
                    Projects that
                    <br />
                    <span className="text-[var(--brand-primary)]">Define</span>{" "}
                    Excellence
                  </>
                ) : (
                  <>
                    مشاريع تُجسّد
                    <br />
                    <span className="text-[var(--brand-primary)]">التميز</span>
                  </>
                )}
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex self-start items-center gap-2 text-sm font-medium tracking-wide text-[var(--gis-text-muted)] transition-colors hover:text-[var(--brand-primary)] md:self-auto"
            >
              {language === "en" ? "All Projects" : "جميع المشاريع"}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </FadeSection>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((project, i) => (
            <FadeSection key={project.id} delay={i * 100}>
              <Link href={`/projects/${project.id}`} className="block h-full">
                <motion.div
                  className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-sm bg-[var(--gis-bg)]"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--gis-surface)] to-[var(--gis-bg)]" />
                  )}
                  <div className="absolute inset-0 scrim-project-t" />

                  {/* Cyan border reveal on hover */}
                  <div className="absolute inset-0 border border-[var(--brand-primary)] opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-sm pointer-events-none" />

                  {/* Bottom metadata */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <span className="mb-2 text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
                      {project.category}
                    </span>
                    <h3 className="mb-1 text-2xl font-black leading-tight tracking-tight text-[var(--gis-text-on-image)] transition-transform duration-500 group-hover:-translate-y-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--gis-text-muted-on-image)]">
                      {project.location}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)] opacity-0 group-hover:opacity-100 transition-all duration-500">
                      {language === "en" ? "View Project" : "عرض المشروع"}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 bg-[var(--brand-primary)] transition-transform duration-500 group-hover:scale-x-100" />
                </motion.div>
              </Link>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}