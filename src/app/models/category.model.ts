export type Category =
  | 'learning'
  | 'work'
  | 'gym'
  | 'book'
  | 'walk'
  | 'gaming'
  | 'rest'
  | 'planning';

export const CATEGORY_META: Record<Category, { label: string; icon: string; color: string }> = {
  learning: { label: 'Учёба', icon: '📚', color: '#6366f1' },
  work: { label: 'Работа', icon: '💼', color: '#64748b' },
  gym: { label: 'Зал', icon: '🏋️', color: '#ef4444' },
  book: { label: 'Книга', icon: '📖', color: '#8b5cf6' },
  walk: { label: 'Прогулка', icon: '🚶', color: '#10b981' },
  gaming: { label: 'Игра', icon: '🎮', color: '#f59e0b' },
  rest: { label: 'Отдых', icon: '😌', color: '#06b6d4' },
  planning: { label: 'Планирование', icon: '📋', color: '#ec4899' },
};
