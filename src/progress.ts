/**
 * Training progress, kept only on this device (localStorage). Nothing leaves the device.
 * Storage can be unavailable (private browsing, blocked site data), so every access is guarded.
 */
export interface Attempt {
  at: string;
  mode: 'practice' | 'assessment';
  correct: boolean;
  score: number;
  total: number;
}

export type Progress = Record<string, Attempt[]>;

const KEY = 'dp-training-progress-v1';

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Progress) : {};
  } catch {
    return {};
  }
}

export function recordAttempt(scenarioId: string, a: Attempt): Progress {
  const p = loadProgress();
  p[scenarioId] = [...(p[scenarioId] ?? []), a].slice(-20);
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable: progress just isn't kept */
  }
  return p;
}

export function clearProgress() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

/** Best result per scenario: passed in assessment mode, passed in practice only, or attempted. */
export function status(attempts: Attempt[] | undefined): 'passed' | 'practised' | 'attempted' | 'new' {
  if (!attempts?.length) return 'new';
  if (attempts.some((a) => a.mode === 'assessment' && a.correct)) return 'passed';
  if (attempts.some((a) => a.correct)) return 'practised';
  return 'attempted';
}
