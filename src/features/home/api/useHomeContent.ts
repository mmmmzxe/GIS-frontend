import { useClients } from "@/features/clients/api/useClients";
import { useProjects } from "@/features/projects/api/useProjects";
import { useLanguage } from "@/i18n/LanguageContext";

export function useHomeContent() {
  const { language } = useLanguage();
  const projectsQuery = useProjects(language);
  const clientsQuery = useClients();

  const projects = projectsQuery.data ?? [];
  const clients = clientsQuery.data ?? [];
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

  return {
    projects,
    clients,
    featuredProjects,
    isLoadingProjects: projectsQuery.isLoading,
    isLoadingClients: clientsQuery.isLoading,
  };
}