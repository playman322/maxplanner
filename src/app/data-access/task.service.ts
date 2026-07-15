import { Injectable, inject, signal, computed } from '@angular/core';
import {
  TaskTemplate,
  CompletionRecord,
  CompletionStatus,
  TaskNote,
  Weekday,
} from '../models';
import { STORAGE_ADAPTER } from './storage.provider';
import {
  todayString,
  getWeekday,
  getWeekRange,
  generateId,
  compareTime,
} from '../shared/utils/date.utils';

export interface DayTask {
  template: TaskTemplate;
  completion: CompletionRecord | null;
  note: TaskNote | null;
  status: 'pending' | 'done' | 'skipped';
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private storage = inject(STORAGE_ADAPTER);

  private _templates = signal<TaskTemplate[]>(this.storage.getTemplates());
  private _completions = signal<CompletionRecord[]>(this.storage.getCompletions());
  private _notes = signal<TaskNote[]>(this.storage.getNotes());
  private _today = signal(todayString());

  readonly templates = this._templates.asReadonly();
  readonly today = this._today.asReadonly();

  readonly todayTasks = computed(() => {
    const weekday = getWeekday(new Date(this._today()));
    return this.getTasksForDay(this._today(), weekday);
  });

  readonly weekStats = computed(() => {
    const { start, end } = getWeekRange(new Date(this._today()));
    const completions = this._completions().filter(
      (c) => c.date >= start && c.date <= end && c.status === 'done',
    );
    const templates = this._templates();

    const count = (category: string) =>
      completions.filter((c) => {
        const t = templates.find((tpl) => tpl.id === c.templateTaskId);
        return t?.category === category;
      }).length;

    const mandatory = templates.filter((t) => !t.isOptional);
    const mandatoryDone = completions.filter((c) => {
      const t = templates.find((tpl) => tpl.id === c.templateTaskId);
      return t && !t.isOptional;
    }).length;

    return {
      learningDone: count('learning'),
      bookDone: count('book'),
      gymDone: count('gym'),
      mandatoryPercent:
        mandatory.length > 0
          ? Math.round((mandatoryDone / mandatory.length) * 100)
          : 0,
    };
  });

  // ─── Templates ────────────────────────────────────────

  addTemplate(data: Omit<TaskTemplate, 'id' | 'sortOrder'>): void {
    const existing = this._templates().filter((t) => t.weekday === data.weekday);
    const maxOrder = existing.reduce((max, t) => Math.max(max, t.sortOrder), 0);
    const template: TaskTemplate = { ...data, id: generateId(), sortOrder: maxOrder + 1 };
    const updated = [...this._templates(), template];
    this.storage.saveTemplates(updated);
    this._templates.set(updated);
  }

  updateTemplate(updated: TaskTemplate): void {
    const all = this._templates().map((t) => (t.id === updated.id ? updated : t));
    this.storage.saveTemplates(all);
    this._templates.set(all);
  }

  removeTemplate(id: string): void {
    const updated = this._templates().filter((t) => t.id !== id);
    this.storage.saveTemplates(updated);
    this._templates.set(updated);
  }

  // ─── Completions ──────────────────────────────────────

  completeTask(templateTaskId: string, status: CompletionStatus): void {
    const date = this._today();
    const existing = this._completions().find(
      (c) => c.templateTaskId === templateTaskId && c.date === date,
    );
    const record: CompletionRecord = existing
      ? { ...existing, status, completedAt: new Date().toISOString() }
      : { id: generateId(), templateTaskId, date, status, completedAt: new Date().toISOString() };
    this.storage.saveCompletion(record);
    this._completions.set(this.storage.getCompletions());
  }

  undoCompletion(templateTaskId: string): void {
    const existing = this._completions().find(
      (c) => c.templateTaskId === templateTaskId && c.date === this._today(),
    );
    if (existing) {
      this.storage.removeCompletion(existing.id);
      this._completions.set(this.storage.getCompletions());
    }
  }

  // ─── Notes ────────────────────────────────────────────

  /**
   * Сохраняет или обновляет заметку.
   * Если text пустой — удаляет заметку.
   */
  saveNote(templateTaskId: string, text: string): void {
    const date = this._today();
    if (text.trim() === '') {
      this.storage.removeNote(templateTaskId, date);
    } else {
      const existing = this._notes().find(
        (n) => n.templateTaskId === templateTaskId && n.date === date,
      );
      const note: TaskNote = {
        id: existing?.id ?? generateId(),
        templateTaskId,
        date,
        text: text.trim(),
        updatedAt: new Date().toISOString(),
      };
      this.storage.upsertNote(note);
    }
    this._notes.set(this.storage.getNotes());
  }

  // ─── Queries ──────────────────────────────────────────

  getTasksForDay(date: string, weekday: Weekday): DayTask[] {
    const dayCompletions = this._completions().filter((c) => c.date === date);
    const dayNotes = this._notes().filter((n) => n.date === date);
    return this._templates()
      .filter((t) => t.weekday === weekday)
      .sort((a, b) => compareTime(a.time, b.time) || a.sortOrder - b.sortOrder)
      .map((template) => {
        const completion = dayCompletions.find((c) => c.templateTaskId === template.id) ?? null;
        const note = dayNotes.find((n) => n.templateTaskId === template.id) ?? null;
        return { template, completion, note, status: completion ? completion.status : 'pending' };
      });
  }

  getTemplatesByDay(): Record<Weekday, TaskTemplate[]> {
    const result = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] } as Record<
      Weekday,
      TaskTemplate[]
    >;
    for (const t of this._templates()) {
      result[t.weekday].push(t);
    }
    for (const day of Object.keys(result) as unknown as Weekday[]) {
      result[day].sort((a, b) => compareTime(a.time, b.time) || a.sortOrder - b.sortOrder);
    }
    return result;
  }

  refreshToday(): void {
    this._today.set(todayString());
  }
}
