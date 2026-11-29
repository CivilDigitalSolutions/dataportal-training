import { useState, type ReactNode } from 'react';
import { OutcomeCard, QuestionCard, RouteBadge, Trail } from '../components/Walker';
import { SCENARIOS, SCENARIO_MAP } from '../content/scenarios';
import type { Option, Scenario } from '../content/types';
import { currentNode, grade, type Answer, type Grade } from '../engine';
import { recordAttempt } from '../progress';

export type Mode = 'practice' | 'assessment';

export function ScenarioRunPage({ id }: { id: string }) {
  const s = SCENARIO_MAP[id];
  if (!s) {
    return (
      <main className="page">
        <h1>Scenario not found</h1>
        <a href="#/scenarios">Back to scenarios</a>
      </main>
    );
  }
  // Keyed so that moving to the next scenario starts with clean state.
  return <Run key={s.id} s={s} />;
}

function Brief({ s }: { s: Scenario }) {
  return (
    <section className="card brief">
      <p className="eyebrow">
        {s.difficulty} · {s.tags.join(' · ')}
      </p>
      <h1>{s.title}</h1>
      <p>{s.brief}</p>
      <dl className="facts">
        <dt>Data you want</dt>
        <dd>{s.dataWanted}</dd>
        <dt>Held by</dt>
        <dd>{s.holder}</dd>
      </dl>
    </section>
  );
}

interface RunProps {
  s: Scenario;
  /** Skip the mode choice (used by the random loop, where the mode is chosen once). */
  fixedMode?: Mode;
  /** In the random loop: what "next" does, and a line saying where the officer is in the loop. */
  onNext?: () => void;
  status?: ReactNode;
}

export function Run({ s, fixedMode, onNext, status }: RunProps) {
  const [mode, setMode] = useState<Mode | null>(fixedMode ?? null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  // Practice mode: wrong picks at the current question, and the confirmation shown after a right one.
  const [ruledOut, setRuledOut] = useState<Set<string>>(new Set());
  const [mistakes, setMistakes] = useState<Set<string>>(new Set());
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string; pending?: Answer } | null>(null);
  const [result, setResult] = useState<Grade | null>(null);
  const n = currentNode(answers);

  const finish = (all: Answer[], m: Mode) => {
    const g = grade(s, all);
    // In practice mode, a step only counts as right if it was right first time.
    const scored: Grade =
      m === 'practice' ? { ...g, steps: g.steps.map((x) => ({ ...x, correct: !mistakes.has(x.nodeId) })), score: g.total - mistakes.size } : g;
    const passed = m === 'practice' ? scored.score === scored.total : g.correct;
    recordAttempt(s.id, { at: new Date().toISOString(), mode: m, correct: passed, score: scored.score, total: scored.total });
    setResult({ ...scored, correct: passed });
  };

  const advance = (a: Answer, m: Mode) => {
    const all = [...answers, a];
    setAnswers(all);
    setRuledOut(new Set());
    setFeedback(null);
    if (currentNode(all).kind === 'outcome') finish(all, m);
  };

  const pick = (o: Option) => {
    if (n.kind !== 'question' || !mode) return;
    const a = { nodeId: n.id, optionId: o.id };
    if (mode === 'assessment') return advance(a, mode);
    const step = s.path[n.id];
    if (!step || step.option === o.id) {
      setFeedback({ ok: true, text: step?.why ?? 'Correct.', pending: a });
    } else {
      const tries = new Set(ruledOut).add(o.id);
      setRuledOut(tries);
      setMistakes(new Set(mistakes).add(n.id));
      const reveal = tries.size >= 2;
      const right = n.options.find((x) => x.id === step.option)?.label;
      setFeedback({
        ok: false,
        text: reveal ? `The answer is “${right}”. ${step.why}` : 'Not quite. Read the scenario again, or open “Help me decide”, and try another answer.',
      });
    }
  };

  const restart = () => {
    setAnswers([]);
    setRuledOut(new Set());
    setMistakes(new Set());
    setFeedback(null);
    setResult(null);
  };

  const nextScenario = SCENARIOS[(SCENARIOS.findIndex((x) => x.id === s.id) + 1) % SCENARIOS.length];

  if (!mode) {
    return (
      <main className="page">
        {status ?? (
          <a className="crumb" href="#/scenarios">
            ← All scenarios
          </a>
        )}
        <Brief s={s} />
        <div className="card">
          <h2 style={{ marginTop: 0 }}>How do you want to do this one?</h2>
          <div className="mode-pick">
            <button onClick={() => setMode('practice')}>
              <strong>Practice</strong>
              <span>Feedback at every step. Wrong answers are explained.</span>
            </button>
            <button className="secondary" onClick={() => setMode('assessment')}>
              <strong>Assessment</strong>
              <span>No hints. You’re marked when you reach a decision.</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (result) {
    return (
      <main className="page">
        {status ?? (
          <a className="crumb" href="#/scenarios">
            ← All scenarios
          </a>
        )}
        <section className={`card verdict ${result.correct ? 'pass' : 'fail'}`} aria-live="polite">
          <p className="eyebrow">{mode === 'practice' ? 'Practice' : 'Assessment'} result</p>
          <h1>{result.correct ? 'Correct route' : result.outcome.id === result.expected.id ? 'Right route, with some wrong turns' : 'Not the right route'}</h1>
          <p>
            You reached <RouteBadge route={result.outcome.route} /> <strong>{result.outcome.title}</strong>
            {result.outcome.id !== result.expected.id && (
              <>
                . The right answer was <RouteBadge route={result.expected.route} /> <strong>{result.expected.title}</strong>
              </>
            )}
            .
          </p>
          <p className="score">
            {result.score} of {result.total} questions right{mode === 'practice' ? ' first time' : ''}
          </p>
        </section>

        <section className="card">
          <h2 style={{ marginTop: 0 }}>Step by step</h2>
          <ol className="review">
            {result.steps.map((x) => (
              <li key={x.nodeId} className={x.correct ? 'ok' : 'bad'}>
                <p className="q">{x.prompt}</p>
                {!x.correct && mode === 'assessment' && <p className="small">You answered: {x.chosen ?? 'didn’t reach this question'}</p>}
                <p className="small">
                  <span aria-hidden>{x.correct ? '✓' : '✗'}</span> <strong>{x.expected}</strong>. {x.why}
                </p>
              </li>
            ))}
          </ol>
          <div className="takeaway">
            <strong>Remember</strong>
            <p>{s.takeaway}</p>
          </div>
        </section>

        <OutcomeCard o={result.expected} title="The correct outcome" />

        <div className="actions">
          {onNext ? (
            <>
              <button onClick={onNext}>Next random scenario →</button>
              <button className="secondary" onClick={restart}>
                Try this one again
              </button>
            </>
          ) : (
            <>
              <button onClick={restart}>Try again</button>
              <a className="button secondary" href={`#/scenarios/${nextScenario.id}`}>
                Next scenario →
              </a>
            </>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      {status ?? (
        <a className="crumb" href="#/scenarios">
          ← All scenarios
        </a>
      )}
      <Brief s={s} />
      <Trail answers={answers} />
      {n.kind === 'question' && (
        <QuestionCard q={n} step={answers.length + 1} onPick={pick} ruledOut={ruledOut} disabled={!!feedback?.ok}>
          {feedback && (
            <div className={`feedback ${feedback.ok ? 'ok' : 'bad'}`} role="status">
              <strong>{feedback.ok ? 'Correct.' : 'Not quite.'}</strong> {feedback.ok ? feedback.text : feedback.text.replace(/^Not quite\. /, '')}
              {feedback.ok && feedback.pending && (
                <div>
                  <button onClick={() => advance(feedback.pending!, mode)}>Continue →</button>
                </div>
              )}
            </div>
          )}
          <p className="small muted mode-note">{mode === 'practice' ? 'Practice mode: feedback at every step.' : 'Assessment mode: you’ll be marked at the end.'}</p>
          {onNext && (
            <button className="secondary skip-btn" onClick={onNext}>
              Skip this scenario →
            </button>
          )}
        </QuestionCard>
      )}
    </main>
  );
}
