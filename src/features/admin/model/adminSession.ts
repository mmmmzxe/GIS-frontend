import type { AdminSession as AdminSessionTransport } from "@/lib/admin-client";

export interface AdminSessionState {
  isAuthenticated: boolean;
  expiresAt: number | null;
}

export const DEFAULT_ADMIN_SESSION: AdminSessionState = {
  isAuthenticated: false,
  expiresAt: null,
};

export function normalizeAdminSession(session?: AdminSessionTransport | null): AdminSessionState {
  return {
    isAuthenticated: session?.authenticated ?? false,
    expiresAt: session?.expiresAt ?? null,
  };
}