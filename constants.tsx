
import { Subject, DayRecord } from './types';

export const DEFAULT_SUBJECTS: Subject[] = [
  { id: 's1', name: 'AL-QURAN', color: '#6366f1', targetMinutes: 60 }, // Indigo
  { id: 's2', name: 'ACADEMIC', color: '#10b981', targetMinutes: 60 }, // Emerald
  { id: 's3', name: 'ENGLISH', color: '#f43f5e', targetMinutes: 60 }, // Rose
  { id: 's4', name: 'HARFIYAH', color: '#f59e0b', targetMinutes: 60 }, // Amber
  { id: 's5', name: 'PHYSIOLOGY', color: '#0ea5e9', targetMinutes: 60 }, // Sky
  { id: 's6', name: 'RELIGION', color: '#8b5cf6', targetMinutes: 60 }, // Violet
  { id: 's7', name: 'ANATOMY', color: '#64748b', targetMinutes: 60 }, // Slate
  { id: 's8', name: 'HALAQAH', color: '#06b6d4', targetMinutes: 60 }, // Cyan
  { id: 's9', name: 'INDO', color: '#f97316', targetMinutes: 60 }, // Orange
  { id: 's10', name: 'READ BOOK', color: '#14b8a6', targetMinutes: 60 }, // Teal
  { id: 's11', name: 'CHINESE', color: '#d946ef', targetMinutes: 60 }, // Fuchsia
  { id: 's12', name: 'REVIEW/H', color: '#ec4899', targetMinutes: 60 }, // Pink
];

export const generateHarmoniousColor = () => {
  const hues = [210, 220, 230, 250, 260, 280, 310, 330, 350, 10, 140, 160, 180, 190];
  const hue = hues[Math.floor(Math.random() * hues.length)];
  const saturation = 60 + Math.random() * 20; // 60-80%
  const lightness = 45 + Math.random() * 20; // 45-65%
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

export const generateInitialTimeSlots = () => {
  const initial: Record<string, string | null> = {};
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 10) {
      const key = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
      initial[key] = null;
    }
  }
  return initial;
};

export const createEmptyDay = (date: string): DayRecord => ({
  date,
  wakeUpTime: '06:00',
  bedTime: '22:00',
  weather: 'Sun',
  mood: 'Smile',
  paperColor: '#ffffff',
  paperPattern: 'none',
  mustDo: [
    { id: 't1', text: '', completed: false },
    { id: 't2', text: '', completed: false },
    { id: 't3', text: '', completed: false }
  ],
  timeSlots: generateInitialTimeSlots(),
  achievements: '',
  goalStatus: '',
  reflection: '',
});
