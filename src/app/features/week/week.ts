import { Component, inject, computed } from '@angular/core';
import { TaskService } from '../../data-access/task.service';
import { TranslatePipe } from '../../shared/i18n/translate.pipe';
import { CATEGORY_META, Weekday } from '../../models';

@Component({
  selector: 'app-week',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './week.html',
  styleUrl: './week.scss',
})
export class WeekComponent {
  private taskService = inject(TaskService);

  readonly days: Weekday[] = [1, 2, 3, 4, 5, 6, 0];
  readonly templatesByDay = computed(() => this.taskService.getTemplatesByDay());
  readonly categoryMeta = CATEGORY_META;
}
