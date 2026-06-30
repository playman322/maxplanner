import { Component, inject, input, output } from '@angular/core';
import { DayTask } from '../../../data-access/task.service';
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
  task = input.required<DayTask>();
  complete = output<void>();
  skip = output<void>();
  undo = output<void>();

  categoryIcon(): string {
    return CATEGORY_META[this.task().template.category].icon;
  }

  categoryKey(): string {
    return `categories.${this.task().template.category}`;
  }
}
