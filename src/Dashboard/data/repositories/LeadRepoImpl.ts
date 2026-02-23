import type { LeadRepository } from "../../domain/repositories/leadRepo";
import type { Lead } from "../../domain/entities/lead";
import api from "../../../api/apiinterceptor"; 
import type { LeadListResponse } from "../../domain/entities/leadresponse";
export class LeadRepositoryImpl implements LeadRepository {



async getAll(params?: { page: number; limit: number; search: string }): Promise<LeadListResponse> {
  const query = new URLSearchParams();

  if (params) {
    if (params.page !== undefined) query.append("page", params.page.toString());
    if (params.limit !== undefined) query.append("limit", params.limit.toString());
    if (params.search) query.append("search", params.search);
  }

  const res = await api.get<LeadListResponse>(`/api/leads?${query.toString()}`);
  return res.data;
}

  async getById(id: string): Promise<Lead> {
    const res = await api.get<Lead>(`/api/leads/${id}`);
    return res.data;
  }

  async create(
    data: Omit<Lead, "_id" | "createdAt" | "updatedAt">
  ): Promise<Lead> {
    const res = await api.post<Lead>("/api/leads", data);
    return res.data;
  }

  async update(id: string, data: Partial<Lead>): Promise<Lead> {
    const res = await api.put<Lead>(`/api/leads/${id}`, data);
    return res.data;
  }

  async delete(id: string): Promise<void> {
    await api.delete(`/api/leads/${id}`);
  }
}