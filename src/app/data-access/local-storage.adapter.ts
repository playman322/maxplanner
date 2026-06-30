import { TaskTemplate, CompletionRecord } from '../models';
import { StorageAdapter } from './storage.interface';

const KEYS = {
  TEMPLATES: 'mp_templates',
  COMPLETIONS: 'mp_completions',
} as const;

export class LocalStorageAdapter implements StorageAdapter {
  getTemplates(): TaskTemplate[] {
    return this.read<TaskTemplate[]>(KEYS.TEMPLATES) ?? [];
  }

  saveTemplates(templates: TaskTemplate[]): void {
    this.write(KEYS.TEMPLATES, templates);
  }

  getCompletions(): CompletionRecord[] {
    return this.read<CompletionRecord[]>(KEYS.COMPLETIONS) ?? [];
  }

  saveCompletion(record: CompletionRecord): void {
    const all = this.getCompletions();
    const idx = all.findIndex((r) => r.id === record.id);
    if (idx >= 0) {
      all[idx] = record;
    } else {
      all.push(record);
    }
    this.write(KEYS.COMPLETIONS, all);
  }

  removeCompletion(id: string): void {
    const all = this.getCompletions().filter((r) => r.id !== id);
    this.write(KEYS.COMPLETIONS, all);
  }

  getCompletionsByDate(date: string): CompletionRecord[] {
    return this.getCompletions().filter((r) => r.date === date);
  }

  getCompletionsByDateRange(startDate: string, endDate: string): CompletionRecord[] {
    return this.getCompletions().filter((r) => r.date >= startDate && r.date <= endDate);
  }

  private read<T>(key: string): T | null {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  private write(key: string, value: unknown): void {
    localStorage.setItem(key, JSON.stringify(value));
  }
}
