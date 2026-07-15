import { Component, inject, computed, signal } from '@angular/core';
import { TaskService } from '../../data-access/task.service';
import { TranslatePipe } from '../../shared/i18n/translate.pipe';
import { CATEGORY_META, Weekday } from '../../models';
import { DayDetailComponent } from './day-detail/day-detail.component';

@Component({
  selector: 'app-week',
  standalone: true,
  imports: [TranslatePipe, DayDetailComponent],
  templateUrl: './week.html',
  styleUrl: './week.scss',
})
export class WeekComponent {
  private taskService = inject(TaskService);

  readonly days: Weekday[] = [1, 2, 3, 4, 5, 6, 0];
  readonly $templatesByDay = computed(() => this.taskService.getTemplatesByDay());
  readonly categoryMeta = CATEGORY_META;

  readonly $selectedDay = signal<Weekday | null>(null);

  openDay(day: Weekday): void {
    this.$selectedDay.set(day);
  }

  closeDay(): void {
    this.$selectedDay.set(null);
  }
}
