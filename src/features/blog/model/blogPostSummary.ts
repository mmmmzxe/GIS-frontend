import type { BlogPost } from "@/lib/generated/api.schemas";
import type { Language } from "@/i18n/translations";

export interface BlogPostSummary {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  imageUrl?: string;
  publishedAt: string;
}

export function mapBlogPostSummary(post: BlogPost, language: Language): BlogPostSummary {
  return {
    id: post.id,
    title: language === "ar" ? post.titleAr : post.titleEn,
    excerpt: language === "ar" ? post.excerptAr : post.excerptEn,
    author: post.author,
    imageUrl: post.imageUrl,
    publishedAt: post.publishedAt ?? post.createdAt,
  };
}