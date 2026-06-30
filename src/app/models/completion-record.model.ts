export type CompletionStatus = 'done' | 'skipped';

export interface CompletionRecord {
  id: string;
  templateTaskId: string;
  date: string; // "YYYY-MM-DD"
  status: CompletionStatus;
  completedAt: string; // ISO timestamp
}
