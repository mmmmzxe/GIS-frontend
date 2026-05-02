import type { Service } from "@/lib/generated/api.schemas";
import type { Language } from "@/i18n/translations";

export interface ServiceDetail {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  imageUrl?: string;
}

export function mapServiceDetail(service: Service, language: Language): ServiceDetail {
  const description = language === "ar" ? service.descriptionAr : service.descriptionEn;
  const fullDescription = language === "ar"
    ? (service.fullDescriptionAr || service.descriptionAr)
    : (service.fullDescriptionEn || service.descriptionEn);

  return {
    id: service.id,
    title: language === "ar" ? service.titleAr : service.titleEn,
    description,
    fullDescription,
    imageUrl: service.imageUrl,
  };
}