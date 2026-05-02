import { useGetSiteSummary } from "@/lib/api-client";
import type { SiteSummary } from "@/lib/generated/api.schemas";

export interface AdminSiteSummary {
  totalServices: number;
  totalProjects: number;
  totalClients: number;
  totalBlogPosts: number;
  unreadMessages: number;
  projectsByCategory: Array<{
    category: string;
    count: number;
  }>;
}

function mapSiteSummary(summary?: SiteSummary): AdminSiteSummary | undefined {
  if (!summary) {
    return undefined;
  }

  return {
    totalServices: summary.totalServices,
    totalProjects: summary.totalProjects,
    totalClients: summary.totalClients,
    totalBlogPosts: summary.totalBlogPosts,
    unreadMessages: summary.unreadMessages,
    projectsByCategory: summary.projectsByCategory.map((category) => ({
      category: category.category,
      count: category.count,
    })),
  };
}

export function useAdminSiteSummary() {
  const query = useGetSiteSummary();

  return {
    ...query,
    data: mapSiteSummary(query.data),
  };
}