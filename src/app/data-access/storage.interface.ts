import { TaskTemplate, CompletionRecord, TaskNote } from '../models';

export interface StorageAdapter {
  // Task templates
  getTemplates(): TaskTemplate[];
  saveTemplates(templates: TaskTemplate[]): void;

  // Completion records
  getCompletions(): CompletionRecord[];
  saveCompletion(record: CompletionRecord): void;
  removeCompletion(id: string): void;
  getCompletionsByDate(date: string): CompletionRecord[];
  getCompletionsByDateRange(startDate: string, endDate: string): CompletionRecord[];

  // Task notes (per-day, auto-expire)
  getNotes(): TaskNote[];
  upsertNote(note: TaskNote): void;
  removeNote(templateTaskId: string, date: string): void;
  getNotesByDate(date: string): TaskNote[];
}
