export type Review = { due: number; level: number };
export type Progress = {
  day: number;
  completed: string[];
  attempts: number;
  correct: number;
  activeDates: string[];
  reviews: Record<string, Review>;
};

export const initial: Progress = {
  day: 1, completed: [], attempts: 0, correct: 0, activeDates: [], reviews: {},
};
export const storageKey = 'bulgarca-cepte-v1';
const intervals = [1, 3, 7, 14, 30];

export function localDate(now: Date) {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-');
}

export function recordAnswer(state: Progress, key: string, correct: boolean, now = new Date()): Progress {
  const reviews = { ...state.reviews };
  const existing = reviews[key];
  if (!correct || existing) {
    const level = correct && existing ? Math.min(existing.level + 1, intervals.length + 1) : 0;
    if (level > intervals.length) delete reviews[key];
    else {
      const due = new Date(now);
      if (correct) due.setDate(due.getDate() + intervals[level - 1]);
      else due.setMinutes(due.getMinutes() + 10);
      reviews[key] = { due: due.getTime(), level };
    }
  }
  return {
    ...state, attempts: state.attempts + 1, correct: state.correct + Number(correct),
    activeDates: [...new Set([...state.activeDates, localDate(now)])], reviews,
  };
}

export function finish(state: Progress, day: number): Progress {
  return {
    ...state,
    completed: [...new Set([...state.completed, String(day)])],
    day: Math.min(90, Math.max(state.day, day + 1)),
  };
}

export function normalizeAnswer(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\u0301/g, '').normalize('NFC')
    .replace(/[.!?…]+$/u, '').trim().replace(/\s+/g, ' ');
}
