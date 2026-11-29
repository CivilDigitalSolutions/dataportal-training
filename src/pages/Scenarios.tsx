import { useMemo, useState } from 'react';
import { SCENARIOS } from '../content/scenarios';
import { loadProgress, status } from '../progress';

const STATUS_LABEL = { passed: 'Right', practised: 'Right', attempted: 'Try again', new: 'New' } as const;
const LEVELS = ['All', 'Foundation', 'Intermediate', 'Advanced'] as const;

export function ScenariosPage() {
  const progress = useMemo(loadProgress, []);
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('All');
  const list = SCENARIOS.filter((s) => level === 'All' || s.difficulty === level);
  const right = SCENARIOS.filter((s) => ['passed', 'practised'].includes(status(progress[s.id]))).length;

  return (
    <main className="page">
      <header className="page-head">
        <h1>Cases</h1>
        <p className="muted">
          Pick the route for each. {right} of {SCENARIOS.length} right.
        </p>
      </header>
      <a className="card loop-cta" href="#/random">
        <div>
          <h2>Random loop</h2>
          <p className="muted small">Shuffled. Keep going.</p>
        </div>
        <span className="button">Start →</span>
      </a>
      <div className="chips" role="group" aria-label="Filter by level">
        {LEVELS.map((l) => (
          <button key={l} className={`chip${l === level ? ' on' : ''}`} aria-pressed={l === level} onClick={() => setLevel(l)}>
            {l}
          </button>
        ))}
      </div>
      <ul className="scenario-list">
        {list.map((s) => {
          const st = status(progress[s.id]);
          return (
            <li key={s.id}>
              <a className="card scenario-card" href={`#/scenarios/${s.id}`}>
                <div className="row">
                  <span className={`level level-${s.difficulty.toLowerCase()}`}>{s.difficulty}</span>
                  <span className={`status status-${st}`}>{STATUS_LABEL[st]}</span>
                </div>
                <h2>{s.title}</h2>
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
