import { TaskTemplate, CompletionRecord, TaskNote } from '../models';
import { StorageAdapter } from './storage.interface';

const KEYS = {
  TEMPLATES: 'mp_templates',
  COMPLETIONS: 'mp_completions',
  NOTES: 'mp_notes',
} as const;

export class LocalStorageAdapter implements StorageAdapter {
  // ─── Templates ────────────────────────────────────────
  getTemplates(): TaskTemplate[] {
    return this.read<TaskTemplate[]>(KEYS.TEMPLATES) ?? [];
  }

  saveTemplates(templates: TaskTemplate[]): void {
    this.write(KEYS.TEMPLATES, templates);
  }

  // ─── Completions ──────────────────────────────────────
  getCompletions(): CompletionRecord[] {
    return this.read<CompletionRecord[]>(KEYS.COMPLETIONS) ?? [];
  }

  saveCompletion(record: CompletionRecord): void {
    const all = this.getCompletions();
    const idx = all.findIndex((r) => r.id === record.id);
    if (idx >= 0) all[idx] = record;
    else all.push(record);
    this.write(KEYS.COMPLETIONS, all);
  }

  removeCompletion(id: string): void {
    this.write(KEYS.COMPLETIONS, this.getCompletions().filter((r) => r.id !== id));
  }

  getCompletionsByDate(date: string): CompletionRecord[] {
    return this.getCompletions().filter((r) => r.date === date);
  }

  getCompletionsByDateRange(startDate: string, endDate: string): CompletionRecord[] {
    return this.getCompletions().filter((r) => r.date >= startDate && r.date <= endDate);
  }

  // ─── Notes ────────────────────────────────────────────
  getNotes(): TaskNote[] {
    return this.read<TaskNote[]>(KEYS.NOTES) ?? [];
  }

  upsertNote(note: TaskNote): void {
    const all = this.getNotes();
    const idx = all.findIndex(
      (n) => n.templateTaskId === note.templateTaskId && n.date === note.date,
    );
    if (idx >= 0) all[idx] = note;
    else all.push(note);
    this.write(KEYS.NOTES, all);
  }

  removeNote(templateTaskId: string, date: string): void {
    this.write(
      KEYS.NOTES,
      this.getNotes().filter((n) => !(n.templateTaskId === templateTaskId && n.date === date)),
    );
  }

  getNotesByDate(date: string): TaskNote[] {
    return this.getNotes().filter((n) => n.date === date);
  }

  // ─── Helpers ──────────────────────────────────────────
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
