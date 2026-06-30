import { Category } from './category.model';
import { Weekday } from './weekday.model';

export interface TaskTemplate {
  id: string;
  title: string;
  description: string;
  weekday: Weekday;
  time: string; // "HH:mm"
  category: Category;
  durationMinutes: number;
  isOptional: boolean;
  sortOrder: number;
}
