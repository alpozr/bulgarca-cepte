import type { Progress } from './progress.ts';

// Apply only this device's changes to the latest shared copy.
export function mergeProgress(base: Progress, local: Progress, remote: Progress): Progress {
  const reviews = { ...remote.reviews };
  for (const id of new Set([...Object.keys(base.reviews), ...Object.keys(local.reviews)])) {
    const before = base.reviews[id];
    const after = local.reviews[id];
    if (before?.due === after?.due && before?.level === after?.level) continue;
    if (after) reviews[id] = after;
    else delete reviews[id];
  }
  return {
    day: Math.max(local.day, remote.day),
    completed: [...new Set([...remote.completed, ...local.completed])],
    attempts: remote.attempts + Math.max(0, local.attempts - base.attempts),
    correct: remote.correct + Math.max(0, local.correct - base.correct),
    activeDates: [...new Set([...remote.activeDates, ...local.activeDates])],
    reviews,
  };
}

export type PendingWrite = { id: string; revision: number; draft: Progress; merged: Progress };
export type Snapshot = { base: Progress; draft: Progress; dirty: boolean; pending?: PendingWrite };

export function acknowledge(snapshot: Snapshot, write: PendingWrite, remote: Progress): Snapshot {
  const changed = snapshot.draft !== write.draft &&
    JSON.stringify(snapshot.draft) !== JSON.stringify(write.draft);
  return {
    base:remote,
    draft:changed ? mergeProgress(write.draft, snapshot.draft, remote) : remote,
    dirty:changed,
  };
}
export type CloudRow = { revision: number; progress: Progress };
