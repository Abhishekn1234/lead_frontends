import type { Lead } from "../../domain/entities/lead";

interface LeadViewModalProps {
  lead: Lead;
  onClose: () => void;
}

export default function LeadViewModal({ lead, onClose }: LeadViewModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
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