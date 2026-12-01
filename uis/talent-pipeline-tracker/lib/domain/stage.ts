export const RECORD_STAGES = ["pending", "review", "personal_interview", "technical_interview", "offer_presented"] as const;
export type RecordStage = (typeof RECORD_STAGES)[number];

export const RECORD_STAGE_LABELS: Record<RecordStage, string> = {
  pending: "Pendiente de revisión",
  review: "En revisión",
  personal_interview: "Entrevista personal",
  technical_interview: "Entrevista técnica",
  offer_presented: "Oferta presentada",
};
