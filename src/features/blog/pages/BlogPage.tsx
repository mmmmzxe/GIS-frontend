import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useBlogPosts } from "@/features/blog/api/useBlogPosts";
import PageHero from "@/shared/components/layout/PageHero";
import ContentGridSkeleton from "@/components/content/ContentGridSkeleton";
import BlogPostCard from "@/components/content/BlogPostCard";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  "All",
  "Security",
  "Technology",
  "Fire Safety",
  "Smart Systems",
  "Industry News",
];

export default function BlogPage() {
  const { language, t, dir } = useLanguage();
  const { data: posts, isLoading } = useBlogPosts(language);
  const [activeCategory, setActiveCategory] = useState("All");

  // Summary type has no category; show all posts regardless of filter
  const filtered = posts;

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">
      <PageHero
        eyebrow="Insights & News"
        title={
          <>
            Industry{" "}
            <span style={{ color: "var(--brand-primary)" }}>Insights</span>
          </>
        }
        description="Technical deep-dives, industry trends, and company updates from the GIS team."
        backgroundImage="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=60"
      />

      <section className="py-16 mx-auto w-full max-w-[1600px] px-8 md:px-16 lg:px-24">
        {/* Category filter */}
        <div className="mb-14 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => {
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
                {cat}
              </motion.button>
            );
          })}
        </div>

        {isLoading ? (
          <ContentGridSkeleton count={3} />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered?.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <BlogPostCard
                    post={post}
                    dir={dir}
                    language={language}
                    readMoreLabel={t.common.readMore}
                  />
                </motion.div>
              ))}
              {filtered?.length === 0 && (
                <div className="col-span-full py-24 text-center text-[var(--gis-text-muted)] border border-dashed border-[var(--gis-border)] rounded-sm">
                  No articles in this category yet.
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </section>
    </div>
  );
}