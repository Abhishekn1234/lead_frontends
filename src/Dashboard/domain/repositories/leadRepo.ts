import type { LeadListResponse } from "../entities/leadresponse";
import type { Lead } from "../entities/lead";

export interface LeadRepository {
getAll(params?: { page: number; limit: number; search: string }): Promise<LeadListResponse>;
  getById(id: string): Promise<Lead>;
  create(data: Omit<Lead, "_id" | "createdAt" | "updatedAt">): Promise<Lead>;
  update(id: string, data: Partial<Lead>): Promise<Lead>;
  delete(id: string): Promise<void>;
}