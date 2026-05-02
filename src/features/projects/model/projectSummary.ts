import type { Project } from "@/lib/generated/api.schemas";
import type { Language } from "@/i18n/translations";

export interface ProjectSummary {
  id: number;
  title: string;
  category: string;
  location: string;
  client: string;
  imageUrl?: string;
  featured: boolean;
}

export function mapProjectSummary(project: Project, language: Language): ProjectSummary {
  return {
    id: project.id,
    title: language === "ar" ? project.titleAr : project.titleEn,
    category: project.category,
    location: project.location,
    client: project.client,
    imageUrl: project.images[0],
    featured: project.featured,
  };
}