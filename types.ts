
export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 is Sunday

export interface Activity {
  id: string;
  name: string;
  days: DayOfWeek[];
  createdAt: number;
}

export interface CompletionRecord {
  activityId: string;
  date: string; // YYYY-MM-DD
}

export type TabType = 'tracker' | 'config';

export const DAYS_NAMES = [
  'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
];

export const DAYS_SHORT = [
  'Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'
];
