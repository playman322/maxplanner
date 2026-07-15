import { Component, inject, input, output } from '@angular/core';
import { DayTask } from '../../../data-access/task.service';
import { TaskService } from '../../../data-access/task.service';
import { CATEGORY_META } from '../../../models';
import { TranslatePipe } from '../../../shared/i18n/translate.pipe';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: 'task-card.component.html',
  styleUrl: 'task-card.component.scss',
})
export class TaskCardComponent {
  private taskService = inject(TaskService);

  readonly $task = input.required<DayTask>();
  complete = output<void>();
  skip = output<void>();
  undo = output<void>();

  categoryIcon(): string {
    return CATEGORY_META[this.$task().template.category].icon;
  }

  categoryKey(): string {
    return `categories.${this.$task().template.category}`;
  }

  /**
   * Черновик заметки пока пользователь печатает — не сбрасывается между нажатиями.
   * null = пользователь ещё не начинал редактирование в этой сессии.
   */
  private _noteDraft: string | null = null;

  get currentNoteText(): string {
    return this.$task().note?.text ?? '';
  }

  onNoteInput(value: string): void {
    this._noteDraft = value;
  }

  onNoteBlur(): void {
    if (this._noteDraft !== null) {
      this.taskService.saveNote(this.$task().template.id, this._noteDraft);
      this._noteDraft = null;
    }
  }
}
