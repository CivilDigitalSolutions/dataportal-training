import { useState } from 'react';
import { OutcomeCard, QuestionCard, Trail } from '../components/Walker';
import { currentNode, decisionLog, type Answer } from '../engine';

/** Free walk through the tree for a real enquiry. Nothing is saved. */
export function GuidePage() {
  const [context, setContext] = useState('');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [copied, setCopied] = useState(false);
  const n = currentNode(answers);

  const copy = async () => {
    const text = decisionLog(answers, context);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy your log:', text);
    }
  };

  return (
    <main className="page">
      <header className="page-head">
        <h1>Guide me</h1>
        <p className="muted">Answer a few questions. Nothing is saved.</p>
      </header>

      {answers.length === 0 && (
        <div className="card">
          <label htmlFor="ctx">
            Data wanted <span className="muted">(optional)</span>
          </label>
          <input id="ctx" value={context} onChange={(e) => setContext(e.target.value)} placeholder="For example: subscriber details for a number" />
          <p className="small muted">No names or personal details.</p>
        </div>
      )}

      <Trail answers={answers} onJump={(i) => setAnswers(answers.slice(0, i))} />

      {n.kind === 'question' ? (
        <QuestionCard q={n} step={answers.length + 1} onPick={(o) => setAnswers([...answers, { nodeId: n.id, optionId: o.id }])}>
          {answers.length > 0 && (
            <button className="secondary back" onClick={() => setAnswers(answers.slice(0, -1))}>
              ← Back
            </button>
          )}
        </QuestionCard>
      ) : (
        <>
          <OutcomeCard o={n} />
          <div className="actions">
            <button onClick={copy}>{copied ? 'Copied ✓' : 'Copy log'}</button>
            <button className="secondary" onClick={() => setAnswers(answers.slice(0, -1))}>
              ← Back
            </button>
            <button className="secondary" onClick={() => setAnswers([])}>
              Start again
            </button>
          </div>
        </>
      )}
    </main>
  );
}
