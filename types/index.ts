export interface Competitor {
  name: string;
  website: string;
  features: string[];
  pricing: string;
  targetAudience: string;
  positioning: string;
  strengths: string[];
  weaknesses: string[];
}

export interface Lead {
  companyName: string;
  website: string;
  industry: string;
  contactPerson: string;
  jobTitle: string;
  email: string;
  linkedin: string;
  confidenceScore: number;
}