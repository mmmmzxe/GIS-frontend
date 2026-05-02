import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useProjects } from "@/features/projects/api/useProjects";
import PageHero from "@/shared/components/layout/PageHero";
import ProjectCard from "@/components/content/ProjectCard";
import ContentGridSkeleton from "@/components/content/ContentGridSkeleton";
import { motion, AnimatePresence } from "framer-motion";

const projectCategories = [
  "All", "Commercial", "Healthcare", "Residential", "Industrial", "Government",
];

export default function ProjectsPage() {
  const { language, t, dir } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");
  const selectedCategory =
    activeCategory !== "All" ? activeCategory : undefined;
  const { data: projects, isLoading } = useProjects(language, selectedCategory);

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">
      <PageHero
        eyebrow="Our Portfolio"
        title={
          <>
            Projects that{" "}
            <span style={{ color: "var(--brand-primary)" }}>Define</span> Excellence
          </>
        }
        description="Complex installations and critical infrastructure projects across the region."
        backgroundImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=60"
      />

      <section className="py-16 mx-auto w-full max-w-[1600px] px-8 md:px-16 lg:px-24">
        {/* Category filter */}
        <div className="mb-14 flex flex-wrap gap-3">
          {projectCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`rounded-sm px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
                  active
                    ? "text-[var(--gis-bg)] border-transparent"
                    : "text-[var(--gis-text-muted)] border-[var(--gis-border)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                }`}
                style={
                  active
                    ? {
                        background: "var(--brand-primary)",
                        boxShadow: "0 0 20px rgba(211,168,6,0.35)",
                      }
                    : {}
                }
              >
                {cat === "All" ? t.projects.all : cat}
              </motion.button>
            );
          })}
        </div>

        {isLoading ? (
          <ContentGridSkeleton
            count={4}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            itemClassName="rounded-sm overflow-hidden border border-[var(--gis-border)]"
            imageClassName="h-64 w-full"
            bodyClassName="p-0"
          />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {projects?.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <ProjectCard
                    project={project}
                    dir={dir}
                    readMoreLabel={t.common.readMore}
                  />
                </motion.div>
              ))}
              {projects?.length === 0 && (
                <div className="col-span-full py-24 text-center text-[var(--gis-text-muted)] border border-dashed border-[var(--gis-border)] rounded-sm">
                  No projects found in this category.
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </section>
    </div>
  );
}