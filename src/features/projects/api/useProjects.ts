import { getGetProjectQueryKey, useGetProject, useListProjects } from "@/lib/api-client";
import type { Language } from "@/i18n/translations";
import { mapProjectDetail } from "@/features/projects/model/projectDetail";
import { mapProjectSummary } from "@/features/projects/model/projectSummary";
import { MOCK_PROJECTS } from "@/lib/mockData";

export function useProjects(language: Language, category?: string) {
  const query = useListProjects({ lang: language, category });
  const mapped = Array.isArray(query.data) 
    ? query.data.map((project) => mapProjectSummary(project, language))
    : undefined;

  const filtered = category
    ? MOCK_PROJECTS.filter((p) =>
        p.category.toLowerCase().includes(category.toLowerCase())
      )
    : MOCK_PROJECTS;

  return {
    ...query,
    isLoading: query.isLoading && !query.isError,
    data: (mapped && mapped.length > 0) ? mapped : filtered,
  };
}

export function useProject(id: number, language: Language) {
  const query = useGetProject(id, {
    query: { enabled: id > 0, queryKey: getGetProjectQueryKey(id) },
  });

  return {
    ...query,
    isLoading: query.isLoading && !query.isError,
    data: query.data ? mapProjectDetail(query.data, language) : undefined,
  };
}