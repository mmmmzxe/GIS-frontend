import { getGetBlogPostQueryKey, useGetBlogPost, useListBlogPosts } from "@/lib/api-client";
import type { Language } from "@/i18n/translations";
import { mapBlogPostDetail } from "@/features/blog/model/blogPostDetail";
import { mapBlogPostSummary } from "@/features/blog/model/blogPostSummary";
import { MOCK_BLOG_POSTS } from "@/lib/mockData";

export function useBlogPosts(language: Language) {
  const query = useListBlogPosts({ lang: language });
  const mapped = Array.isArray(query.data)
    ? query.data.map((post) => mapBlogPostSummary(post, language))
    : undefined;

  return {
    ...query,
    isLoading: query.isLoading && !query.isError,
    data: (mapped && mapped.length > 0) ? mapped : MOCK_BLOG_POSTS,
  };
}

export function useBlogPost(id: number, language: Language) {
  const query = useGetBlogPost(id, {
    query: {
      enabled: id > 0,
      queryKey: getGetBlogPostQueryKey(id),
    },
  });

  return {
    ...query,
    isLoading: query.isLoading && !query.isError,
    data: query.data ? mapBlogPostDetail(query.data, language) : undefined,
  };
}