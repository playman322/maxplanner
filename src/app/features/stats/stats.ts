import { Component, inject } from '@angular/core';
import { TaskService } from '../../data-access/task.service';
import { TranslatePipe } from '../../shared/i18n/translate.pipe';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class StatsComponent {
  private taskService = inject(TaskService);
  readonly $stats = this.taskService.$weekStats;
}
