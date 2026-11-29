import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Option, OutcomeNode, QuestionNode } from '../content/types';
import { ROUTE_LABEL } from '../content/tree';
import { question, type Answer } from '../engine';

export function RouteBadge({ route }: { route: string }) {
  return <span className={`badge route-${route.toLowerCase()}`}>{ROUTE_LABEL[route] ?? route}</span>;
}

/** The trail of questions already answered. Tapping one goes back to it. */
export function Trail({ answers, onJump }: { answers: Answer[]; onJump?: (index: number) => void }) {
  if (!answers.length) return null;
  return (
    <ol className="trail" aria-label="Your answers so far">
      {answers.map((a, i) => {
        const q = question(a.nodeId);
        const label = q.options.find((o) => o.id === a.optionId)?.label;
        return (
          <li key={a.nodeId}>
            {onJump ? (
              <button className="link" onClick={() => onJump(i)} title="Change this answer">
                <span className="muted">{q.short}:</span> {label}
              </button>
            ) : (
              <>
                <span className="muted">{q.short}:</span> {label}
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
}

interface QuestionProps {
  q: QuestionNode;
  step: number;
  onPick: (o: Option) => void;
  /** Option ids to show as already tried and wrong (practice mode). */
  ruledOut?: Set<string>;
  disabled?: boolean;
  children?: ReactNode;
}

export function QuestionCard({ q, step, onPick, ruledOut, disabled, children }: QuestionProps) {
  const [help, setHelp] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  // Move focus to each new question so keyboard and screen reader users follow along.
  useEffect(() => {
    setHelp(false);
    heading.current?.focus();
  }, [q.id]);

  return (
    <section className="card question" aria-labelledby={`h-${q.id}`}>
      <p className="eyebrow">Question {step}</p>
      <h2 id={`h-${q.id}`} ref={heading} tabIndex={-1}>
        {q.prompt}
      </h2>
      {q.help && (
        <>
          <button className="link help-toggle" aria-expanded={help} onClick={() => setHelp(!help)}>
            {help ? 'Hide help' : 'Help'}
          </button>
          {help && (
            <div className="help">
              {q.help.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {q.refs && <p className="refs">{q.refs.join(' · ')}</p>}
            </div>
          )}
        </>
      )}
      <div className="options" role="group" aria-label="Answers">
        {q.options.map((o) => {
          const out = ruledOut?.has(o.id);
          return (
            <button key={o.id} className={`option${out ? ' ruled-out' : ''}`} onClick={() => onPick(o)} disabled={disabled || out}>
              <span className="option-label">{o.label}</span>
              {o.hint && <span className="option-hint">{o.hint}</span>}
            </button>
          );
        })}
      </div>
      {children}
    </section>
  );
}

export function OutcomeCard({ o, title }: { o: OutcomeNode; title?: string }) {
  return (
    <section className={`card outcome outcome-${o.route.toLowerCase()}`} aria-labelledby={`o-${o.id}`}>
      {title !== '' && <p className="eyebrow">{title ?? 'Answer'}</p>}
      <RouteBadge route={o.route} />
      <h2 id={`o-${o.id}`}>{o.title}</h2>
      <p className="lead">{o.summary}</p>
      <h3>Do this</h3>
      <ol className="steps">
        {o.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      {o.inDataPortal && (
        <div className="dp-box">
          <strong>DataPortal</strong>
          <p>{o.inDataPortal}</p>
        </div>
      )}
      {o.pitfalls && (
        <>
          <h3>Watch out</h3>
          <ul className="pitfalls">
            {o.pitfalls.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </>
      )}
      {o.refs && <p className="refs">{o.refs.join(' · ')}</p>}
    </section>
  );
}
