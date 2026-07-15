import { Component, inject, signal, input, output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { TaskService } from '../../../data-access/task.service';
import { TranslatePipe } from '../../../shared/i18n/translate.pipe';
import { CATEGORY_META, Category, Weekday } from '../../../models';
import { TaskTemplate } from '../../../models';
import { getWeekday } from '../../../shared/utils/date.utils';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: 'add-task.component.html',
  styleUrl: 'add-task.component.scss',
})
export class AddTaskComponent {
  private taskService = inject(TaskService);

  /** Показывать ли кнопку-триггер. false — когда открывают программно из родителя */
  readonly $showTrigger = input(true);
  /** День недели по умолчанию при создании */
  readonly $defaultWeekday = input<Weekday | null>(null);
  /** Если передан — форма переходит в режим редактирования */
  readonly $taskToEdit = input<TaskTemplate | null>(null);
  /** Событие после сохранения или удаления */
  readonly saved = output<void>();

  readonly $isOpen = signal(false);

  readonly categories: Category[] = [
    'learning', 'work', 'gym', 'book', 'walk', 'gaming', 'rest', 'planning',
  ];
  readonly weekdays: Weekday[] = [1, 2, 3, 4, 5, 6, 0];
  readonly categoryMeta = CATEGORY_META;

  readonly form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(1)] }),
    description: new FormControl('', { nonNullable: true }),
    weekday: new FormControl<Weekday>(getWeekday(new Date()), { nonNullable: true }),
    time: new FormControl('09:00', { nonNullable: true, validators: [Validators.required] }),
    category: new FormControl<Category>('work', { nonNullable: true }),
    durationMinutes: new FormControl(60, { nonNullable: true, validators: [Validators.min(5), Validators.max(480)] }),
    isOptional: new FormControl(false, { nonNullable: true }),
  });

  open(): void {
    const task = this.$taskToEdit();
    if (task) {
      this.form.reset({
        title: task.title,
        description: task.description,
        weekday: task.weekday,
        time: task.time,
        category: task.category,
        durationMinutes: task.durationMinutes,
        isOptional: task.isOptional,
      });
    } else {
      this.form.reset({
        title: '',
        description: '',
        weekday: this.$defaultWeekday() ?? getWeekday(new Date()),
        time: '09:00',
        category: 'work',
        durationMinutes: 60,
        isOptional: false,
      });
    }
    this.$isOpen.set(true);
  }

  close(): void {
    this.$isOpen.set(false);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const task = this.$taskToEdit();
    if (task) {
      this.taskService.updateTemplate({ ...task, ...this.form.getRawValue() });
    } else {
      this.taskService.addTemplate(this.form.getRawValue());
    }
    this.saved.emit();
    this.close();
  }

  deleteTask(): void {
    const task = this.$taskToEdit();
    if (!task) return;
    this.taskService.removeTemplate(task.id);
    this.saved.emit();
    this.close();
  }

  setCategory(cat: Category): void {
    this.form.patchValue({ category: cat });
  }

  setWeekday(day: Weekday): void {
    this.form.patchValue({ weekday: day });
  }
}
