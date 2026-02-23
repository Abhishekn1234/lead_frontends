export type LeadStatus =
  | "New"
  | "Contacted"
  | "Interested"
  | "Converted"
  | "Closed";

export type LeadSource =
  | "Website"
  | "Facebook"
  | "Other"
  | "Referral";

export interface Lead {
  _id: string;
  name: string;
  email: string;
  phone: string;
  status: LeadStatus;
  source: LeadSource;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}