import { useEffect, useState } from "react";
import { LeadUseCases } from "../../domain/usecase/Leadusecase";
import { LeadRepositoryImpl } from "../../data/repositories/LeadRepoImpl";
import type { Lead } from "../../domain/entities/lead";
import type { LeadListResponse } from "../../domain/entities/leadresponse";
const repo = new LeadRepositoryImpl();
const useCases = LeadUseCases(repo);

export function useLeads() {

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);


  const [search, setSearch] = useState("");


  const fetchLeads = async () => {
    setLoading(true);
    setError(null);

    try {

      const res: LeadListResponse = await useCases.getAllLeads({ page, limit, search });
      setLeads(res.data); 
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } catch (err: any) {
      setError(err.message || "Failed to fetch leads");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  const addLead = async (data: Omit<Lead, "_id" | "createdAt" | "updatedAt">) => {
    setLoading(true);
    setError(null);
    try {
      const newLead = await useCases.createLead(data);
      setLeads(prev => [newLead, ...prev]); 
    } catch (err: any) {
      setError(err.message || "Failed to create lead");
    } finally {
      setLoading(false);
    }
  };

  const updateLead = async (id: string, data: Partial<Lead>) => {
    setLoading(true);
    setError(null);
    try {
      const updatedLead = await useCases.updateLead(id, data);
      setLeads(prev => prev.map(l => (l._id === id ? updatedLead : l)));
    } catch (err: any) {
      setError(err.message || "Failed to update lead");
    } finally {
      setLoading(false);
    }
  };


  const deleteLead = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await useCases.deleteLead(id);
      setLeads(prev => prev.filter(l => l._id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete lead");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchLeads();
  }, [page, search, limit]);

  return {
    leads,
    loading,
    error,
    page,
    limit,
    totalPages,
    total,
    setPage,
    setLimit,
    setSearch,
    fetchLeads,
    addLead,
    updateLead,
    deleteLead,
  };
}