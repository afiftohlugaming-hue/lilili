
export interface Subject {
  id: string;
  name: string;
  color: string;
  targetMinutes?: number;
}

export type PaperPattern = 'none' | 'dot-grid' | 'graph-paper' | 'blueprint' | 'topo' | 'grid-large' | 'isometric';

export interface DayRecord {
  date: string;
  wakeUpTime: string;
  bedTime: string;
  weather: string;
  mood: string;
  paperColor: string;
  paperPattern: PaperPattern;
  mustDo: Task[];
  timeSlots: Record<string, string | null>;
  achievements?: string;
  goalStatus?: string;
  reflection?: string;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}
