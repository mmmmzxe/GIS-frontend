import { getGetServiceQueryKey, useGetService, useListServices } from "@/lib/api-client";
import type { Language } from "@/i18n/translations";
import { mapServiceDetail } from "@/features/services/model/serviceDetail";
import { mapServiceSummary } from "@/features/services/model/serviceSummary";
import { MOCK_SERVICES } from "@/lib/mockData";

export function useServices(language: Language) {
  const query = useListServices({ lang: language });
  const mapped = Array.isArray(query.data)
    ? query.data.map((service) => mapServiceSummary(service, language))
    : undefined;

  return {
    ...query,
    isLoading: query.isLoading && !query.isError,
    data: (mapped && mapped.length > 0) ? mapped : MOCK_SERVICES,
  };
}

export function useService(id: number, language: Language) {
  const query = useGetService(id, {
    query: { enabled: id > 0, queryKey: getGetServiceQueryKey(id) },
  });

  return {
    ...query,
    isLoading: query.isLoading && !query.isError,
    data: query.data ? mapServiceDetail(query.data, language) : undefined,
  };
}