import type { Project } from "@/lib/generated/api.schemas";
import type { Language } from "@/i18n/translations";
import { formatMonthYear } from "@/shared/lib/date";

export interface ProjectDetail {
  id: number;
  title: string;
  description: string;
  category: string;
  client: string;
  location: string;
  completedDate: string;
  images: string[];
}

export function mapProjectDetail(project: Project, language: Language): ProjectDetail {
  return {
    id: project.id,
    title: language === "ar" ? project.titleAr : project.titleEn,
    description: language === "ar" ? project.descriptionAr : project.descriptionEn,
    category: project.category,
    client: project.client,
    location: project.location,
    completedDate: formatMonthYear(project.createdAt, language),
    images: project.images,
  };
}