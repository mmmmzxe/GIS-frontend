import { getListClientsQueryKey, useListClients } from "@/lib/api-client";
import { mapClientSummary } from "@/features/clients/model/clientSummary";
import { MOCK_CLIENTS } from "@/lib/mockData";

export function useClients() {
  const query = useListClients({
    query: { queryKey: getListClientsQueryKey() },
  });
  const mapped = Array.isArray(query.data) ? query.data.map(mapClientSummary) : undefined;

  return {
    ...query,
    isLoading: query.isLoading && !query.isError,
    data: (mapped && mapped.length > 0) ? mapped : MOCK_CLIENTS,
  };
}