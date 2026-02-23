import type { LeadRepository } from "../../domain/repositories/leadRepo";
import type { Lead } from "../../domain/entities/lead";
import type { LeadListResponse } from "../entities/leadresponse";

export const LeadUseCases = (repo: LeadRepository) => ({
  
    getAllLeads: async (params: { page: number; limit: number; search: string }): Promise<LeadListResponse> => {
    return repo.getAll(params);
  },


  getLeadById: async (id: string): Promise<Lead> => {
    return repo.getById(id);
  },

 
  createLead: async (
    data: Omit<Lead, "_id" | "createdAt" | "updatedAt">
  ): Promise<Lead> => {
    return repo.create(data);
  },


  updateLead: async (id: string, data: Partial<Lead>): Promise<Lead> => {
    return repo.update(id, data);
  },

 
  deleteLead: async (id: string): Promise<void> => {
    return repo.delete(id);
  },
});