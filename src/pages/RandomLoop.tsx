import { useEffect, useState } from 'react';
import { SCENARIOS, SCENARIO_MAP } from '../content/scenarios';
import { nextRound } from '../shuffle';
import { Run, type Mode } from './ScenarioRun';

type Level = 'All' | 'Foundation' | 'Intermediate' | 'Advanced';

interface Loop {
  mode: Mode;
  level: Level;
  deck: string[];
  index: number;
  round: number;
  done: number;
}

const KEY = 'dp-training-loop-v1';

// Remembering the loop is a convenience so a reload resumes where the officer was. It can fail safely.
function load(): Loop | null {
  try {
    const l = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Loop | null;
    // Drop a saved loop that refers to scenarios that no longer exist.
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
    const count = pool(level).length;
    const start = (mode: Mode) => setLoop({ mode, level, deck: nextRound(pool(level)), index: 0, round: 1, done: 0 });
    return (
      <main className="page">
        <header className="page-head">
          <h1>Random loop</h1>
          <p className="muted">
            Work through the scenarios in a random order, one after another. Each one comes up once per round. When a round ends, the scenarios are reshuffled and it starts
            again, so you can keep going for as long as you like.
          </p>
        </header>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Which scenarios?</h2>
          <div className="chips" role="group" aria-label="Level">
            {(['All', 'Foundation', 'Intermediate', 'Advanced'] as Level[]).map((l) => (
              <button key={l} className={`chip${l === level ? ' on' : ''}`} aria-pressed={l === level} onClick={() => setLevel(l)}>
                {l}
              </button>
            ))}
          </div>
          <p className="small muted">{count} scenarios per round.</p>
          <h2>How do you want to train?</h2>
          <div className="mode-pick">
            <button onClick={() => start('practice')}>
              <strong>Practice</strong>
              <span>Feedback at every step.</span>
            </button>
            <button className="secondary" onClick={() => start('assessment')}>
              <strong>Assessment</strong>
              <span>No hints. Marked at the end of each scenario.</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  const id = loop.deck[loop.index];
  const next = () => {
    window.scrollTo(0, 0);
    setLoop((l) => {
      if (!l) return l;
      const done = l.done + 1;
      if (l.index + 1 < l.deck.length) return { ...l, index: l.index + 1, done };
      return { ...l, deck: nextRound(pool(l.level), l.deck[l.index]), index: 0, round: l.round + 1, done };
    });
  };

  const status = (
    <div className="loop-bar">
      <span>
        <strong>Random loop</strong> · {loop.mode === 'practice' ? 'Practice' : 'Assessment'} · Scenario {loop.index + 1} of {loop.deck.length}
        {loop.round > 1 && ` · Round ${loop.round}`}
      </span>
      <button className="link" onClick={() => setLoop(null)}>
        Stop
      </button>
    </div>
  );

  // Keyed on the position, not just the id, so the same scenario in a later round starts fresh.
  return <Run key={`${loop.round}-${loop.index}`} s={SCENARIO_MAP[id]} fixedMode={loop.mode} onNext={next} status={status} />;
}
