import { TaskTemplate, CompletionRecord } from '../models';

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
}
