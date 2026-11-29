import { useState } from 'react';
import { GLOSSARY, RULES_OF_THUMB } from '../content/glossary';
import { SCENARIOS } from '../content/scenarios';
import { clearProgress, loadProgress, status } from '../progress';

const isRight = (s: ReturnType<typeof status>) => s === 'passed' || s === 'practised';

export function HomePage() {
  const progress = loadProgress();
  const right = SCENARIOS.filter((s) => isRight(status(progress[s.id]))).length;
  return (
    <main className="page">
      <section className="hero">
        <h1>DPA or IPA?</h1>
        <p>Pick the right route for getting data from a company.</p>
      </section>
      <div className="grid">
        <a className="card tile" href="#/scenarios">
          <h2>Cases</h2>
          <p className="muted">{SCENARIOS.length} cases. Choose the route.</p>
          <div className="meter" aria-label={`${right} of ${SCENARIOS.length} right`}>
            <span style={{ width: `${(right / SCENARIOS.length) * 100}%` }} />
          </div>
          <p className="small muted">
            {right} of {SCENARIOS.length} right
          </p>
        </a>
        <a className="card tile" href="#/random">
          <h2>Random loop</h2>
          <p className="muted">All cases, shuffled.</p>
        </a>
        <a className="card tile" href="#/guide">
          <h2>Guide me</h2>
          <p className="muted">Get an answer for a real enquiry.</p>
        </a>
        <a className="card tile" href="#/reference">
          <h2>Reference</h2>
          <p className="muted">Key terms.</p>
        </a>
      </div>
      <section className="card key-rule">
        <h2 style={{ marginTop: 0 }}>Remember</h2>
        <p>
          Phone, internet, email, app or postal data about who, when or where is <strong>IPA</strong>. Never ask for it with a DPA request.
        </p>
      </section>
    </main>
  );
}

export function ProgressPage() {
  const [p, setP] = useState(loadProgress);
  const rows = SCENARIOS.map((s) => {
    const attempts = p[s.id] ?? [];
    return { s, st: status(attempts), tries: attempts.length, last: attempts[attempts.length - 1] };
  });
  const reset = () => {
    if (confirm('Clear all progress on this device?')) {
      clearProgress();
      setP({});
    }
  };
  return (
    <main className="page">
      <header className="page-head">
        <h1>Progress</h1>
        <p className="muted">Saved on this device only.</p>
      </header>
      <div className="stats">
        <div className="card stat">
          <span className="num">{rows.filter((r) => isRight(r.st)).length}</span>
          <span className="muted small">right</span>
        </div>
        <div className="card stat">
          <span className="num">{rows.filter((r) => r.st !== 'new').length}</span>
          <span className="muted small">tried</span>
        </div>
        <div className="card stat">
          <span className="num">{SCENARIOS.length}</span>
          <span className="muted small">cases</span>
        </div>
      </div>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Case</th>
              <th scope="col">Status</th>
              <th scope="col">Tries</th>
              <th scope="col">Last</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.s.id}>
                <td>
                  <a href={`#/scenarios/${r.s.id}`}>{r.s.title}</a>
                </td>
                <td>
                  <span className={`status status-${r.st}`}>{isRight(r.st) ? 'Right' : r.st === 'attempted' ? 'Try again' : 'New'}</span>
                </td>
                <td>{r.tries}</td>
                <td className="small">{r.last ? `${r.last.correct ? 'Right' : 'Wrong'} · ${new Date(r.last.at).toLocaleDateString('en-GB')}` : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="actions no-print">
        <button onClick={() => window.print()}>Print</button>
        <button className="secondary danger" onClick={reset}>
          Clear
        </button>
      </div>
    </main>
  );
}

export function ReferencePage() {
  return (
    <main className="page">
      <header className="page-head">
        <h1>Reference</h1>
      </header>
      <section className="card">
        <h2 style={{ marginTop: 0 }}>Ask in order</h2>
        <ol className="steps">
          <li>Asking a company?</li>
          <li>Is the data from a communications service?</li>
          <li>Does it show what was said? That’s content.</li>
          <li>Is it about the account or its use? That’s IPA.</li>
          <li>Otherwise DPA: a crime or tax purpose you can justify.</li>
        </ol>
      </section>
      <section className="card table-wrap">
        <h2 style={{ marginTop: 0 }}>DPA vs IPA</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">DPA</th>
              <th scope="col">IPA</th>
            </tr>
          </thead>
          <tbody>
            {RULES_OF_THUMB.map((r) => (
              <tr key={r.dpa}>
                <td>{r.dpa}</td>
                <td>{r.ipa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="card">
        <h2 style={{ marginTop: 0 }}>Terms</h2>
        <dl className="glossary">
          {GLOSSARY.map((g) => (
            <div key={g.term}>
              <dt>{g.term}</dt>
              <dd>
                {g.meaning}
                {g.ref && <span className="refs"> {g.ref}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
