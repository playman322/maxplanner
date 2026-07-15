export interface TaskNote {
  id: string;
  templateTaskId: string;
  date: string; // "YYYY-MM-DD"
  text: string;
  updatedAt: string; // ISO timestamp
}
