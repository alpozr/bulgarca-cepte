import { useEffect, useRef, useState } from 'react';
import { initial, storageKey, type Progress } from './progress';
import { acknowledge, mergeProgress, type CloudRow, type Snapshot } from './cloud-progress';
import { supabase } from './supabase';

const importKey = storageKey + ':imported';
type SyncStatus = 'restoring' | 'pending' | 'synced' | 'unavailable';

function read<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

export function useLearningProgress(userId?: string) {
  const key = userId ? storageKey + ':user:' + userId : storageKey;
  const [snapshot, setSnapshot] = useState<Snapshot>(() => {
    const empty = { base:initial, draft:initial, dirty:false };
    return userId ? read(key, empty) : { ...empty, draft:read(key, initial) };
  });
  const current = useRef(snapshot);
  const [storageFailed, setStorageFailed] = useState(false);
  const [status, setStatus] = useState<SyncStatus>('restoring');
  const [ready, setReady] = useState(!userId);
  const wake = useRef<() => void>(() => undefined);

  function save(next: Snapshot) {
    current.current = next;
    setSnapshot(next);
    try { localStorage.setItem(key, JSON.stringify(userId ? next : next.draft)); }
    catch { setStorageFailed(true); }
  }

  function update(transform: (state: Progress) => Progress) {
    save({ ...current.current, draft:transform(current.current.draft), dirty:!!userId });
    if (userId) setStatus('pending');
    wake.current();
  }

  useEffect(() => {
    if (!supabase || !userId) return;
    const client = supabase;
    let active = true;
    let working = false;
    let queued = false;
    let timer: ReturnType<typeof setTimeout>;

    function schedule(delay = 600) {
      clearTimeout(timer);
      timer = setTimeout(() => { void sync(); }, delay);
    }

    async function sync() {
      if (!active) return;
      if (working) {
        queued = true;
        return;
      }
      if (!navigator.onLine) {
        setStatus('unavailable');
        setReady(true);
        return;
      }
      working = true;
      try {
        for (let attempt = 0; attempt < 4; attempt++) {
          let pendingApplied = false;
          const pending = current.current.pending;
          if (pending) {
            const receipt = await client.from('learning_progress_writes').select('write_id')
              .eq('user_id', userId).eq('write_id', pending.id).maybeSingle();
            if (!active) return;
            if (receipt.error) throw receipt.error;
            pendingApplied = !!receipt.data;
          }
          const fetched = await client.from('learning_progress').select('revision, progress')
            .eq('user_id', userId).maybeSingle<CloudRow>();
          if (!active) return;
          if (fetched.error) throw fetched.error;
          const known = fetched.data;
          let captured = current.current;
          if (pending && pendingApplied) {
            captured = acknowledge(captured, pending, known?.progress ?? pending.merged);
            save(captured);
          }
          if (!known && !captured.dirty) {
            const claimant = read<string | null>(importKey, null);
            const guest = read(storageKey, initial);
            if ((!claimant || claimant === userId) && (guest.attempts || guest.completed.length)) {
              localStorage.setItem(importKey, JSON.stringify(userId));
              captured = { base:initial, draft:guest, dirty:true };
              save(captured);
            }
          }
          if (!captured.dirty) {
            if (known) save({ base:known.progress, draft:known.progress, dirty:false });
            setStatus('synced');
            return;
          }
          const proposed = pending && !pendingApplied ? pending : {
            id:crypto.randomUUID(),
            revision:known?.revision ?? 0,
            draft:captured.draft,
            merged:mergeProgress(captured.base, captured.draft, known?.progress ?? initial),
          };
          // Keep the exact pending operation after an ambiguous network failure.
          save({ ...captured, pending:proposed });
          const result = await client.rpc('save_learning_progress', {
            expected_revision:proposed.revision, next_progress:proposed.merged, operation_id:proposed.id,
          });
          if (!active) return;
          if (result.error) throw result.error;
          if (!result.data) {
            save({ ...current.current, pending:undefined });
            continue;
          }
          const next = acknowledge(current.current, proposed, proposed.merged);
          save(next);
          setStatus(next.dirty ? 'pending' : 'synced');
          if (next.dirty) queued = true;
          return;
        }
        throw new Error('Concurrent progress update');
      } catch {
        if (active) setStatus('unavailable');
      } finally {
        working = false;
        if (active) {
          setReady(true);
          if (queued) {
            queued = false;
            schedule();
          }
        }
      }
    }

    const refresh = () => schedule(0);
    wake.current = schedule;
    refresh();
    window.addEventListener('online', refresh);
    window.addEventListener('focus', refresh);
    const interval = window.setInterval(refresh, 60_000);
    return () => {
      active = false;
      wake.current = () => undefined;
      clearTimeout(timer);
      window.clearInterval(interval);
      window.removeEventListener('online', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [key, userId]);

  return { progress:snapshot.draft, update, storageFailed, status, ready, retry:() => wake.current() };
}
