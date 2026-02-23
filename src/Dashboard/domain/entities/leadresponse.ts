import type { Lead } from "./lead";

export interface LeadListResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: Lead[];
}