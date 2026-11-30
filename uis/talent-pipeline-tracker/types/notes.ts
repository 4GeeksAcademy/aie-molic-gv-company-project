export interface NoteOut {
  id: number | string;
  content: string;
  record_id: number | string;
  created_at: string;
}

export interface NoteCreate {
  content: string;
}
