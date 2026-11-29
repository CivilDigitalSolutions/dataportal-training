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
      // Clipboard can be blocked; fall back to a prompt the officer can copy from.
      window.prompt('Copy your decision log:', text);
    }
  };

  return (
    <main className="page">
      <header className="page-head">
        <h1>Guide me</h1>
        <p className="muted">
          Answer a few questions about the data you want, and we’ll tell you which route applies. Nothing you enter here is saved or sent anywhere.
        </p>
      </header>

      {answers.length === 0 && (
        <div className="card">
          <label htmlFor="ctx">
            What data do you want? <span className="muted">(optional, for your decision log)</span>
          </label>
          <input id="ctx" value={context} onChange={(e) => setContext(e.target.value)} placeholder="For example: subscriber details for a mobile number" />
          <p className="small muted">Don’t enter names or other personal details.</p>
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
            <button onClick={copy}>{copied ? 'Copied ✓' : 'Copy decision log'}</button>
            <button className="secondary" onClick={() => setAnswers(answers.slice(0, -1))}>
              ← Back
            </button>
            <button className="secondary" onClick={() => setAnswers([])}>
              Start again
            </button>
          </div>
          <p className="small muted">This is a training aid. Confirm the route with your SPoC or supervisor before acting.</p>
        </>
      )}
    </main>
  );
}
