import React, { useState, useEffect } from "react";
import { useLeads } from "../hooks/useLeads";
import LeadCreateModal from "./LeadCreateModal";
import LeadEditModal from "./LeadEditModal";

interface LeadViewModalProps {
  lead: any;
  onClose: () => void;
}

function LeadViewModal({ lead, onClose }: LeadViewModalProps) {
  return (
    <div className="fixed inset-0 flex justify-center items-center z-50 p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6 relative shadow-lg overflow-y-auto max-h-[90vh]">
        <h2 className="text-xl font-semibold mb-4">Lead Details</h2>
        <div className="space-y-2">
          <div><span className="font-medium">Name:</span> {lead.name}</div>
          <div><span className="font-medium">Email:</span> {lead.email}</div>
          <div><span className="font-medium">Phone:</span> {lead.phone}</div>
          <div><span className="font-medium">Status:</span> {lead.status}</div>
          <div><span className="font-medium">Source:</span> {lead.source}</div>
          <div><span className="font-medium">Created At:</span> {new Date(lead.createdAt).toLocaleString()}</div>
          <div><span className="font-medium">Updated At:</span> {new Date(lead.updatedAt).toLocaleString()}</div>
        </div>
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-lg font-bold"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default function LeadList() {
  const { 
    leads, loading, fetchLeads, deleteLead, page, setPage, 
    totalPages, limit, setLimit, setSearch: setSearchHook 
  } = useLeads();

  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);


  useEffect(() => { setLimit(5); }, []);


  useEffect(() => {
    setSearchHook(search);
    setPage(1);
  }, [search]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value);
  const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => { setLimit(Number(e.target.value)); setPage(1); };

  return (
    <div className="p-4">

      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2">
        <h2 className="text-xl font-semibold">Leads</h2>
        <div className="flex flex-col md:flex-row gap-2 md:gap-2 w-full md:w-auto items-start md:items-center">
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search by name, email, phone"
            className="border p-2 rounded w-full md:w-64"
          />
          <select
            value={limit}
            onChange={handleLimitChange}
            className="border p-2 rounded w-full md:w-auto"
          >
            {[5, 10, 20, 50].map((val) => <option key={val} value={val}>Show {val}</option>)}
          </select>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full md:w-auto"
            onClick={() => setIsCreateOpen(true)}
          >
            Add Lead
          </button>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 hidden sm:table-header-group">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Name</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Email</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Phone</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Source</th>
              <th className="px-4 py-2 text-right text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={6} className="text-center py-4">Loading...</td></tr>
            ) : leads.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-4">No records found</td></tr>
            ) : (
              leads.map(lead => (
                <tr key={lead._id} className="hover:bg-gray-50 sm:table-row flex flex-col sm:flex-row border-b sm:border-b-0 mb-2 sm:mb-0">
                  <td className="px-4 py-2 sm:table-cell flex justify-between sm:block w-full">
                    <span className="font-medium sm:hidden">Name:</span> {lead.name}
                  </td>
                  <td className="px-4 py-2 sm:table-cell flex justify-between sm:block w-full">
                    <span className="font-medium sm:hidden">Email:</span> {lead.email}
                  </td>
                  <td className="px-4 py-2 sm:table-cell flex justify-between sm:block w-full">
                    <span className="font-medium sm:hidden">Phone:</span> {lead.phone}
                  </td>
                  <td className="px-4 py-2 sm:table-cell flex justify-between sm:block w-full">
                    <span className="font-medium sm:hidden">Status:</span> {lead.status}
                  </td>
                  <td className="px-4 py-2 sm:table-cell flex justify-between sm:block w-full">
                    <span className="font-medium sm:hidden">Source:</span> {lead.source}
                  </td>
                 <td className="px-4 py-2 text-right flex gap-2 justify-end sm:table-cell w-full sm:w-auto">
                  <button className="text-blue-600 hover:underline" onClick={() => { setSelectedLead(lead); setIsViewOpen(true); }}>View</button>
                  <button className="text-green-600 hover:underline" onClick={() => { setSelectedLead(lead); setIsEditOpen(true); }}>Edit</button>
                  <button className="text-red-600 hover:underline" onClick={() => deleteLead(lead._id)}>Delete</button>
                </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end mt-2 gap-2 items-center flex-wrap">
        <button disabled={page === 1} onClick={() => setPage(page - 1)} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
      </div>

      {/* Modals */}
      {isCreateOpen && <LeadCreateModal onClose={() => setIsCreateOpen(false)} onSuccess={() => { setIsCreateOpen(false); fetchLeads(); }} />}
      {isEditOpen && selectedLead && <LeadEditModal lead={selectedLead} onClose={() => setIsEditOpen(false)} onSuccess={() => { setIsEditOpen(false); fetchLeads(); }} />}
      {isViewOpen && selectedLead && <LeadViewModal lead={selectedLead} onClose={() => setIsViewOpen(false)} />}
    </div>
  );
}