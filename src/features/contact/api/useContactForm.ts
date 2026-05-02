import { useSubmitContactForm } from "@/lib/api-client";
import type { CreateContactMessageBody } from "@/lib/api-client";

export type ContactFormPayload = CreateContactMessageBody;

export function useContactForm() {
  return useSubmitContactForm();
}