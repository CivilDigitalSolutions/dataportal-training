import { useEffect, useRef, useState, type ReactNode } from 'react';
import { OutcomeCard, RouteBadge } from '../components/Walker';
import { SCENARIOS, SCENARIO_MAP } from '../content/scenarios';
import { CHOICES } from '../content/tree';
import type { Choice, Scenario } from '../content/types';
import { checkChoice, choiceLabel, workings } from '../engine';
import { recordAttempt } from '../progress';

export function ScenarioRunPage({ id }: { id: string }) {
  const s = SCENARIO_MAP[id];
  if (!s) {
    return (
      <main className="page">
        <h1>Not found</h1>
        <a href="#/scenarios">Back</a>
      </main>
    );
  }
  const next = SCENARIOS[(SCENARIOS.findIndex((x) => x.id === s.id) + 1) % SCENARIOS.length];
  // Keyed so that moving to another scenario starts clean.
  return <Run key={s.id} s={s} nextHref={`#/scenarios/${next.id}`} />;
}

interface RunProps {
  s: Scenario;
  /** Normal mode: link to the next scenario in the list. */
  nextHref?: string;
  /** Random loop mode: what "Next" does, and the progress bar shown at the top. */
  onNext?: () => void;
  status?: ReactNode;
}

/** One scenario: read the case, choose the route, see if you were right. */
export function Run({ s, nextHref, onNext, status }: RunProps) {
  const [picked, setPicked] = useState<Choice | null>(null);
  const result = picked ? checkChoice(s, picked) : null;
  const verdict = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (picked) verdict.current?.focus();
  }, [picked]);

  const choose = (c: Choice) => {
    const r = checkChoice(s, c);
    setPicked(c);
    recordAttempt(s.id, { at: new Date().toISOString(), mode: 'assessment', correct: r.correct, score: r.correct ? 1 : 0, total: 1 });
  };

  return (
    <main className="page">
      {status ?? (
        <a className="crumb" href="#/scenarios">
          ← All cases
        </a>
      )}

      <section className="card brief">
        <p className="eyebrow">{s.difficulty}</p>
        <h1>{s.title}</h1>
        <p>{s.brief}</p>
        <dl className="facts">
          <dt>Want</dt>
          <dd>{s.want}</dd>
          <dt>From</dt>
          <dd>{s.from}</dd>
        </dl>
      </section>

      {!result && (
        <section className="card question" aria-labelledby="route-q">
          <h2 id="route-q">Which route?</h2>
          <div className="options" role="group" aria-label="Routes">
            {CHOICES.map((c) => (
              <button key={c.id} className="option" onClick={() => choose(c.id)}>
                <span className="option-label">{c.label}</span>
                <span className="option-hint">{c.hint}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {result && (
        <>
          <section className={`card verdict ${result.correct ? 'pass' : 'fail'}`} aria-live="polite">
            <h2 ref={verdict} tabIndex={-1} style={{ marginTop: 0 }}>
              {result.correct ? 'Right' : 'Not quite'}
            </h2>
            {!result.correct && (
              <p>
                You chose <strong>{choiceLabel(result.picked)}</strong>.
              </p>
            )}
            <p>
              Answer: <RouteBadge route={result.outcome.route} /> <strong>{result.outcome.title}</strong>
            </p>
            <p>{s.takeaway}</p>
          </section>

          <details className="more card">
            <summary>How to work it out</summary>
            <ol className="steps">
              {workings(s).map((w) => (
                <li key={w.q}>
                  <span className="muted">{w.q}:</span> <strong>{w.a}</strong>
                </li>
              ))}
            </ol>
          </details>

          <details className="more card">
            <summary>What to do next</summary>
            <OutcomeCard o={result.outcome} title="" />
          </details>

          <div className="actions">
            {onNext ? (
              <button onClick={onNext}>Next →</button>
            ) : (
              <a className="button" href={nextHref}>
                Next →
              </a>
            )}
            <button className="secondary" onClick={() => setPicked(null)}>
              Try again
            </button>
          </div>
        </>
      )}

      {!result && onNext && (
        <button className="secondary skip-btn" onClick={onNext}>
          Skip →
        </button>
      )}
    </main>
  );
}
