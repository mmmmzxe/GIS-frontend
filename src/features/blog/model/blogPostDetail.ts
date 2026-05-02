import type { BlogPost } from "@/lib/generated/api.schemas";
import type { Language } from "@/i18n/translations";
import { formatLongDate } from "@/shared/lib/date";

export interface BlogPostDetail {
  id: number;
  title: string;
  content: string;
  author: string;
  imageUrl?: string;
  publishedDate: string;
}

export function mapBlogPostDetail(post: BlogPost, language: Language): BlogPostDetail {
  const publishedAt = post.publishedAt ?? post.createdAt;

  return {
    id: post.id,
    title: language === "ar" ? post.titleAr : post.titleEn,
    content: language === "ar" ? post.contentAr : post.contentEn,
    author: post.author,
    imageUrl: post.imageUrl,
    publishedDate: formatLongDate(publishedAt, language),
  };
}