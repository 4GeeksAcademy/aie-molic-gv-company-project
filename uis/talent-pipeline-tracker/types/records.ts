import type { RecordStage } from "@/lib/domain/stage";
import type { RecordStatus } from "@/lib/domain/status";

export interface RecordOut {
  id: number | string;
  full_name: string;
  email: string;
  phone: string;
  position: string;
  experience_years: number;
  status: RecordStatus;
  stage: RecordStage;
  linkedin_url: string | null;
  cv_url: string | null;
  notes_count: number;
  applied_at: string;
  updated_at: string;
}

export interface RecordCreate {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  experience_years: number;
  linkedin_url?: string | null;
  cv_url?: string | null;
}

export interface RecordPatch {
  status?: RecordStatus;
  stage?: RecordStage;
}
