import { useState } from 'react';
import { GLOSSARY, RULES_OF_THUMB } from '../content/glossary';
import { SCENARIOS } from '../content/scenarios';
import { clearProgress, loadProgress, status } from '../progress';

export function HomePage() {
  const progress = loadProgress();
  const passed = SCENARIOS.filter((s) => status(progress[s.id]) === 'passed').length;
  return (
    <main className="page">
      <section className="hero">
        <h1>DPA or IPA?</h1>
        <p>
          Learn to tell when data can be requested from a company under <strong>DPA 2018 Schedule 2</strong>, and when it is <strong>communications data</strong> that must be
          acquired under the <strong>Investigatory Powers Act 2016</strong> through your force’s IPA platform.
        </p>
      </section>
      <div className="grid">
        <a className="card tile" href="#/scenarios">
          <h2>Train on scenarios</h2>
          <p className="muted">
            {SCENARIOS.length} realistic enquiries, from shop CCTV to hotel Wi-Fi. Practise with feedback, then test yourself.
          </p>
          <div className="meter" aria-label={`${passed} of ${SCENARIOS.length} passed`}>
            <span style={{ width: `${(passed / SCENARIOS.length) * 100}%` }} />
          </div>
          <p className="small muted">
            {passed} of {SCENARIOS.length} passed
          </p>
        </a>
        <a className="card tile" href="#/random">
          <h2>Random loop</h2>
          <p className="muted">All {SCENARIOS.length} scenarios in a random order, reshuffled after every round. Good for a quick ten minutes.</p>
        </a>
        <a className="card tile" href="#/guide">
          <h2>Guide me through a real enquiry</h2>
          <p className="muted">Answer the same questions about data you need now, and get a decision log to paste into your notes.</p>
        </a>
        <a className="card tile" href="#/reference">
          <h2>Reference</h2>
          <p className="muted">Key terms, rules of thumb, and the questions to ask yourself.</p>
        </a>
      </div>
      <section className="card key-rule">
        <h2 style={{ marginTop: 0 }}>The one rule to remember</h2>
        <p>
          If a telecoms or postal operator holds the data and it is about its communications service (who, when, where or how), it is <strong>communications data</strong>.
          Obtaining it without lawful authority is an offence, and a willing company doesn’t change that. Apply through your SPoC. <strong>Never use a DPA request for it.</strong>
        </p>
      </section>
    </main>
  );
}

export function ProgressPage() {
  const [p, setP] = useState(loadProgress);
  const rows = SCENARIOS.map((s) => {
    const attempts = p[s.id] ?? [];
    const last = attempts[attempts.length - 1];
    return { s, st: status(attempts), attempts: attempts.length, last };
  });
  const passed = rows.filter((r) => r.st === 'passed').length;
  const reset = () => {
    if (confirm('Clear all your training progress on this device?')) {
      clearProgress();
      setP({});
    }
  };
  return (
    <main className="page">
      <header className="page-head">
        <h1>My progress</h1>
        <p className="muted">Kept on this device only. It isn’t sent anywhere, and it’s lost if you clear your browser data.</p>
      </header>
      <div className="stats">
        <div className="card stat">
          <span className="num">{passed}</span>
          <span className="muted small">passed in assessment</span>
        </div>
        <div className="card stat">
          <span className="num">{rows.filter((r) => r.st !== 'new').length}</span>
          <span className="muted small">attempted</span>
        </div>
        <div className="card stat">
          <span className="num">{SCENARIOS.length}</span>
          <span className="muted small">scenarios in total</span>
        </div>
      </div>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Scenario</th>
              <th scope="col">Status</th>
              <th scope="col">Attempts</th>
              <th scope="col">Last result</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.s.id}>
                <td>
                  <a href={`#/scenarios/${r.s.id}`}>{r.s.title}</a>
                </td>
                <td>
                  <span className={`status status-${r.st}`}>{{ passed: 'Passed', practised: 'Practised', attempted: 'Try again', new: 'Not started' }[r.st]}</span>
                </td>
                <td>{r.attempts}</td>
                <td className="small">
                  {r.last ? `${r.last.score}/${r.last.total} · ${r.last.mode} · ${new Date(r.last.at).toLocaleDateString('en-GB')}` : 'n/a'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="actions no-print">
        <button onClick={() => window.print()}>Print my record</button>
        <button className="secondary danger" onClick={reset}>
          Clear progress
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
        <p className="muted">The questions to ask, rules of thumb and key terms.</p>
      </header>
      <section className="card">
        <h2 style={{ marginTop: 0 }}>The questions, in order</h2>
        <ol className="steps">
          <li>Am I asking a company or organisation for it? If the person gives me their own material, neither route is needed.</li>
          <li>For the service this data comes from, is the holder a telecoms or postal operator?</li>
          <li>Is it content (what was said)? Then it is neither DPA nor IPA. Get advice.</li>
          <li>Is it about the communications service or how it was used? Then it is IPA. If not, it is ordinary company data.</li>
          <li>For DPA: is the purpose crime or tax, and can I justify necessity, prejudice and proportionality?</li>
        </ol>
      </section>
      <section className="card table-wrap">
        <h2 style={{ marginTop: 0 }}>Rules of thumb</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">DPA Schedule 2 (request in DataPortal)</th>
              <th scope="col">IPA communications data (your IPA platform)</th>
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
        <h2 style={{ marginTop: 0 }}>Key terms</h2>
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
      <p className="small muted">
        Draft training material. It is not legal advice and has not yet been approved for operational use. Always follow your force’s policy and your SPoC’s advice.
      </p>
    </main>
  );
}
