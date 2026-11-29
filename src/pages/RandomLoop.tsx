import { useEffect, useState } from 'react';
import { SCENARIOS, SCENARIO_MAP } from '../content/scenarios';
import { nextRound } from '../shuffle';
import { Run } from './ScenarioRun';

type Level = 'All' | 'Foundation' | 'Intermediate' | 'Advanced';

interface Loop {
  level: Level;
  deck: string[];
  index: number;
  round: number;
}

const KEY = 'dp-training-loop-v2';

// Remembering the loop lets a reload resume where the officer was. It can fail safely.
function load(): Loop | null {
  try {
    const l = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Loop | null;
    return l && l.deck.length && l.deck.every((id) => SCENARIO_MAP[id]) && l.index < l.deck.length ? l : null;
  } catch {
    return null;
  }
}
function save(l: Loop | null) {
  try {
    if (l) localStorage.setItem(KEY, JSON.stringify(l));
    else localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

const pool = (level: Level) => SCENARIOS.filter((s) => level === 'All' || s.difficulty === level).map((s) => s.id);

export function RandomLoopPage() {
  const [loop, setLoop] = useState<Loop | null>(load);
  const [level, setLevel] = useState<Level>('All');
  useEffect(() => save(loop), [loop]);

  if (!loop) {
    return (
      <main className="page">
        <header className="page-head">
          <h1>Random loop</h1>
          <p className="muted">Cases in random order. Reshuffles each round.</p>
        </header>
        <div className="card">
          <div className="chips" role="group" aria-label="Level">
            {(['All', 'Foundation', 'Intermediate', 'Advanced'] as Level[]).map((l) => (
              <button key={l} className={`chip${l === level ? ' on' : ''}`} aria-pressed={l === level} onClick={() => setLevel(l)}>
                {l}
              </button>
            ))}
          </div>
          <p className="small muted">{pool(level).length} per round</p>
          <button onClick={() => setLoop({ level, deck: nextRound(pool(level)), index: 0, round: 1 })}>Start</button>
        </div>
      </main>
    );
  }

  const next = () => {
    window.scrollTo(0, 0);
    setLoop((l) => {
      if (!l) return l;
      if (l.index + 1 < l.deck.length) return { ...l, index: l.index + 1 };
      return { ...l, deck: nextRound(pool(l.level), l.deck[l.index]), index: 0, round: l.round + 1 };
    });
  };

  const status = (
    <div className="loop-bar">
      <span>
        {loop.index + 1} of {loop.deck.length}
        {loop.round > 1 && ` · Round ${loop.round}`}
      </span>
      <button className="link" onClick={() => setLoop(null)}>
        Stop
      </button>
    </div>
  );

  // Keyed on position, so the same case in a later round starts fresh.
  return <Run key={`${loop.round}-${loop.index}`} s={SCENARIO_MAP[loop.deck[loop.index]]} onNext={next} status={status} />;
}
