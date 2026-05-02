import { customFetch } from "@/lib/custom-fetch";

export interface AdminSession {
  authenticated: boolean;
  expiresAt?: number;
}

export interface UploadUrlRequest {
  name: string;
  size: number;
  contentType: string;
}

export interface UploadUrlResponse {
  uploadURL: string;
  objectPath: string;
  metadata: UploadUrlRequest;
}

export async function loginAdmin(password: string) {
  return customFetch<{ authenticated: true; expiresIn: number }>("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
}

export async function logoutAdmin() {
  return customFetch<null>("/api/admin/logout", {
    method: "DELETE",
  });
}

export async function getAdminSession() {
  return customFetch<AdminSession>("/api/admin/session", {
    method: "GET",
  });
}

export async function requestUploadUrl(payload: UploadUrlRequest) {
  return customFetch<UploadUrlResponse>("/api/storage/uploads/request-url", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}