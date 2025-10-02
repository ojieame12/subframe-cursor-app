export interface ExtractedExperience {
  title: string;
  company: string;
  startDate?: string; // YYYY-MM
  endDate?: string;   // YYYY-MM | present
  bullets?: string[];
}

export interface ExtractedEducation {
  school: string;
  credential: string;
  startYear?: number;
  endYear?: number;
}

export interface ExtractedMetrics {
  teamSize?: number;
  dailyVolumeUSD?: number;
  costReductionPct?: number;
  efficiencyGains?: number;
}

export interface ResumeExtract {
  personal?: { name?: string; email?: string; location?: string };
  experience: ExtractedExperience[];
  education?: ExtractedEducation[];
  certifications?: ExtractedEducation[];
  skills?: { name: string; level?: string }[];
  metrics?: ExtractedMetrics;
  challenges?: string[];
  excerpts?: { text: string; source?: string; line?: number }[];
}
