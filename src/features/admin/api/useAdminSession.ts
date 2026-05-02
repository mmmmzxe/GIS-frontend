import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAdminSession, loginAdmin, logoutAdmin } from "@/lib/admin-client";
import { DEFAULT_ADMIN_SESSION, normalizeAdminSession } from "@/features/admin/model/adminSession";

export const adminSessionQueryKey = ["admin-session"] as const;

export function useAdminSession() {
  return useQuery({
    queryKey: adminSessionQueryKey,
    queryFn: async () => {
      try {
        return normalizeAdminSession(await getAdminSession());
      } catch {
        return DEFAULT_ADMIN_SESSION;
      }
    },
    retry: false,
  });
}

export function useAdminLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginAdmin,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: adminSessionQueryKey });
    },
  });
}

export function useAdminLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutAdmin,
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: adminSessionQueryKey });
    },
  });
}