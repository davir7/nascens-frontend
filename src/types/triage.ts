export type UrgencyType = "MEDICAL" | "VIOLENCE" | "SELF_HARM";

export type Urgency = {
  detected: boolean;
  types: UrgencyType[];
  actions: string[];
};

export type NeedEvidence = {
  need: string;
  excerpt: string;
};

export type SupportService = {
  id: number;
  title: string;
  description: string;
  modality: string;
  coverage: string;
  institutionId: number;
  institutionName: string;
  city: string;
  state: string;
  phone: string | null;
  website: string | null;
  sourceUrl: string | null;
  lastVerifiedAt: string | null;
  address: string | null;
};

export type TriageResponse = {
  needs: string[];
  services: SupportService[];
  urgency: Urgency;
  evidence: NeedEvidence[];
  clarificationNeeded: boolean;
  clarifyingQuestion: string;
  needsWithServices?: string[];
  needsWithoutServices?: string[];
};
