import { Component, inject, computed } from '@angular/core';
import { TaskService, DayTask } from '../../data-access/task.service';
import { TranslationService } from '../../shared/i18n/translation.service';
import { TranslatePipe } from '../../shared/i18n/translate.pipe';
import { Weekday } from '../../models';
import { getWeekday } from '../../shared/utils/date.utils';
import { TaskCardComponent } from './task-card/task-card.component';
import { AddTaskComponent } from './add-task/add-task.component';

@Component({
  selector: 'app-today',
  standalone: true,
  imports: [TaskCardComponent, AddTaskComponent, TranslatePipe],
  templateUrl: './today.html',
  styleUrl: './today.scss',
})
export class TodayComponent {
  private taskService = inject(TaskService);
  private translationService = inject(TranslationService);

  readonly tasks = this.taskService.todayTasks;

  readonly todayLabel = computed(() => {
    const weekday = getWeekday(new Date(this.taskService.today()));
    return this.translationService.translate(`weekdays.${weekday}`);
  });

  readonly progress = computed(() => {
    const mandatory = this.tasks().filter((t) => !t.template.isOptional);
    const done = mandatory.filter((t) => t.status === 'done').length;
    return { done, total: mandatory.length };
  });

  readonly allMandatoryDone = computed(() => {
    const p = this.progress();
    return p.total > 0 && p.done === p.total;
  });

  onComplete(task: DayTask): void {
    this.taskService.completeTask(task.template.id, 'done');
  }

  onSkip(task: DayTask): void {
    this.taskService.completeTask(task.template.id, 'skipped');
  }

  onUndo(task: DayTask): void {
    this.taskService.undoCompletion(task.template.id);
  }
}
