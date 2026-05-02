import type { Service } from "@/lib/generated/api.schemas";
import type { Language } from "@/i18n/translations";

export interface ServiceSummary {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
}

export function mapServiceSummary(service: Service, language: Language): ServiceSummary {
  return {
    id: service.id,
    title: language === "ar" ? service.titleAr : service.titleEn,
    description: language === "ar" ? service.descriptionAr : service.descriptionEn,
    imageUrl: service.imageUrl,
  };
}