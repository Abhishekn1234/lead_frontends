import  { useState } from "react";
import { useLeads } from "../hooks/useLeads";

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

export default function LeadCreateModal({ onClose, onSuccess }: Props) {
  const { addLead } = useLeads();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"New" | "Contacted" | "Interested" | "Converted" | "Closed">("New");
  const [source, setSource] = useState<"Website" | "Facebook" | "Other" | "Referral">("Website");

  const handleSubmit = async () => {
    await addLead({ name, email, phone, status, source, isActive: true });
    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-gray-100  flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <h3 className="text-lg font-semibold mb-4">Add Lead</h3>
        <div className="flex flex-col gap-3">
          <input className="border p-2 rounded" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input className="border p-2 rounded" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input className="border p-2 rounded" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
          <select className="border p-2 rounded" value={status} onChange={e => setStatus(e.target.value as any)}>
            {["New", "Contacted", "Interested", "Converted", "Closed"].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="border p-2 rounded" value={source} onChange={e => setSource(e.target.value as any)}>
            {["Website", "Facebook", "Other", "Referral"].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <button className="px-4 py-2 rounded bg-gray-200" onClick={onClose}>Cancel</button>
          <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={handleSubmit}>Add</button>
        </div>
      </div>
    </div>
  );
}