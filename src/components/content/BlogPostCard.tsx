import { Link } from "wouter";
import { ArrowRight, Calendar, User, Clock } from "lucide-react";
import type { BlogPostSummary } from "@/features/blog/model/blogPostSummary";
import { motion } from "framer-motion";

interface BlogPostCardProps {
  post: BlogPostSummary;
  dir: "ltr" | "rtl";
  language: string;
  readMoreLabel: string;
}

export default function BlogPostCard({ post, dir, readMoreLabel }: BlogPostCardProps) {
  const readTime = "3 min read";

  return (
    <Link href={`/blog/${post.id}`} className="block h-full">
      <motion.div
        className="group relative overflow-hidden rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] flex flex-col h-full transition-all duration-500 hover:border-[var(--brand-primary)]/50"
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 0 30px rgba(211,168,6,0.12)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
        }}
      >
        {/* Top accent */}
        <div className="absolute top-0 left-0 right-0 h-px origin-left scale-x-0 bg-[var(--brand-primary)] transition-transform duration-500 group-hover:scale-x-100" />

        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-[var(--gis-surface-2)] flex-shrink-0">
          {post.imageUrl ? (
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/10 to-transparent" />
          )}

        </div>

        {/* Body */}
        <div className="p-7 flex flex-col flex-1">
          <div className="flex items-center gap-4 mb-4">
            {post.author && (
              <div className="flex items-center gap-1.5 text-xs text-[var(--gis-text-subtle)]">
                <User className="h-3 w-3" />
                {post.author}
              </div>
            )}
            {post.publishedAt && (
              <div className="flex items-center gap-1.5 text-xs text-[var(--gis-text-subtle)]">
                <Calendar className="h-3 w-3" />
                {post.publishedAt}
              </div>
            )}
            <div className="flex items-center gap-1.5 text-xs text-[var(--gis-text-subtle)] ml-auto">
              <Clock className="h-3 w-3" />
              {readTime}
            </div>
          </div>

          <h3 className="text-lg font-black mb-3 text-[var(--gis-text)] tracking-tight leading-snug transition-colors duration-300 group-hover:text-[var(--brand-primary)] flex-1">
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="text-sm text-[var(--gis-text-muted)] leading-relaxed mb-6 line-clamp-3">
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gis-text-subtle)] transition-colors duration-300 group-hover:text-[var(--brand-primary)] mt-auto">
            {readMoreLabel}
            <ArrowRight
              className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 ${
                dir === "rtl" ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}