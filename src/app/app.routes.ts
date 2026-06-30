import { Routes } from '@angular/router';
import { langGuard } from './shared/i18n/lang.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'ru', pathMatch: 'full' },
  {
    path: ':lang',
    canActivate: [langGuard],
    children: [
      { path: '', redirectTo: 'today', pathMatch: 'full' },
      {
        path: 'today',
        loadComponent: () =>
          import('./features/today/today').then((m) => m.TodayComponent),
      },
      {
        path: 'week',
        loadComponent: () =>
          import('./features/week/week').then((m) => m.WeekComponent),
      },
      {
        path: 'stats',
        loadComponent: () =>
          import('./features/stats/stats').then((m) => m.StatsComponent),
      },
      { path: '**', redirectTo: 'today' },
    ],
  },
  { path: '**', redirectTo: 'ru' },
];
