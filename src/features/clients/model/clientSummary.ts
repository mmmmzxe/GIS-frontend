import type { Client } from "@/lib/generated/api.schemas";

export interface ClientSummary {
  id: number;
  name: string;
  logoUrl?: string;
  website?: string;
}

export function mapClientSummary(client: Client): ClientSummary {
  return {
    id: client.id,
    name: client.name,
    logoUrl: client.logoUrl,
    website: client.website,
  };
}