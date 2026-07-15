import { Component, inject, input, output, signal, computed, viewChild } from '@angular/core';
import { TaskService } from '../../../data-access/task.service';
import { TaskTemplate, Weekday, CATEGORY_META } from '../../../models';
import { TranslatePipe } from '../../../shared/i18n/translate.pipe';
import { AddTaskComponent } from '../../today/add-task/add-task.component';
import { compareTime } from '../../../shared/utils/date.utils';

@Component({
  selector: 'app-day-detail',
  standalone: true,
  imports: [TranslatePipe, AddTaskComponent],
  templateUrl: 'day-detail.component.html',
  styleUrl: 'day-detail.component.scss',
})
export class DayDetailComponent {
  private taskService = inject(TaskService);

  readonly $day = input<Weekday | null>(null);
  readonly closed = output<void>();

  readonly categoryMeta = CATEGORY_META;

  private readonly $addTaskSheet = viewChild(AddTaskComponent);

  /** null = режим добавления, TaskTemplate = режим редактирования */
  readonly $editingTask = signal<TaskTemplate | null>(null);

  readonly $dayTasks = computed(() => {
    const day = this.$day();
    if (day === null) return [];
    return this.taskService
      .$templates()
      .filter((t) => t.weekday === day)
      .sort((a, b) => compareTime(a.time, b.time) || a.sortOrder - b.sortOrder);
  });

  openAdd(): void {
    this.$editingTask.set(null);
    this.$addTaskSheet()?.open();
  }

  openEdit(task: TaskTemplate): void {
    this.$editingTask.set(task);
    this.$addTaskSheet()?.open();
  }
}
