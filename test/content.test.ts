import { describe, expect, it } from 'vitest';
import { CHOICES, NODES, NODE_MAP, ROOT, choiceFor } from '../src/content/tree';
import { SCENARIOS } from '../src/content/scenarios';
import { GLOSSARY } from '../src/content/glossary';
import { checkChoice, currentNode, decisionLog, modelAnswers, workings } from '../src/engine';
import { nextRound, shuffle } from '../src/shuffle';

const words = (t: string) => t.trim().split(/\s+/).length;

describe('decision tree', () => {
  it('has unique node ids and a question at the root', () => {
    expect(new Set(NODES.map((n) => n.id)).size).toBe(NODES.length);
    expect(NODE_MAP[ROOT]?.kind).toBe('question');
  });

  it('every option points at a node that exists, and option ids are unique per question', () => {
    for (const n of NODES) {
      if (n.kind !== 'question') continue;
      expect(new Set(n.options.map((o) => o.id)).size, n.id).toBe(n.options.length);
      for (const o of n.options) expect(NODE_MAP[o.next], `${n.id}.${o.id} -> ${o.next}`).toBeDefined();
    }
  });

  it('every node is reachable from the root and there are no loops', () => {
    const reached = new Set<string>();
    const walk = (id: string, trail: string[]) => {
      expect(trail, `loop via ${id}`).not.toContain(id);
      reached.add(id);
      const n = NODE_MAP[id];
      if (n.kind === 'question') n.options.forEach((o) => walk(o.next, [...trail, id]));
    };
    walk(ROOT, []);
    expect(NODES.map((n) => n.id).filter((id) => !reached.has(id))).toEqual([]);
  });

  it('every outcome is the answer to at least one scenario', () => {
    const used = new Set(SCENARIOS.map((s) => s.expectedOutcome));
    expect(NODES.filter((n) => n.kind === 'outcome' && !used.has(n.id)).map((n) => n.id)).toEqual([]);
  });
});

describe('scenarios', () => {
  it('have unique ids and titles, and there are 40', () => {
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
    expect(new Set(SCENARIOS.map((s) => s.title)).size).toBe(SCENARIOS.length);
    expect(SCENARIOS.length).toBe(40);
  });

  it('use all four routes as the right answer, so the pick is never obvious', () => {
    const rights = new Set(SCENARIOS.map((s) => checkChoice(s, 'DPA').right));
    expect([...rights].sort()).toEqual(['ADVICE', 'DPA', 'IPA', 'NEITHER']);
  });

  for (const s of SCENARIOS) {
    it(`${s.id}: model answer reaches ${s.expectedOutcome}`, () => {
      const { end } = modelAnswers(s);
      expect(end.id).toBe(s.expectedOutcome);
      expect(workings(s).length).toBeGreaterThan(0);
      const right = checkChoice(s, 'DPA').right;
      expect(checkChoice(s, right).correct).toBe(true);
      for (const c of CHOICES.filter((x) => x.id !== right)) expect(checkChoice(s, c.id).correct, c.id).toBe(false);
    });
  }
});

describe('marking', () => {
  it('marks the classic mistake: calling a subscriber check a DPA request', () => {
    const s = SCENARIOS.find((x) => x.id === 'unknown-caller')!;
    const r = checkChoice(s, 'DPA');
    expect(r.correct).toBe(false);
    expect(r.right).toBe('IPA');
    expect(r.outcome.id).toBe('o_ipa_entity');
  });

  it('maps every outcome route to a button', () => {
    for (const n of NODES) if (n.kind === 'outcome') expect(CHOICES.map((c) => c.id)).toContain(choiceFor(n.route));
  });

  it('rejects answers that do not follow the tree', () => {
    expect(() => currentNode([{ nodeId: 'q_content', optionId: 'yes' }])).toThrow();
  });

  it('rejects a model answer that does not fit the tree', () => {
    const bad = { ...SCENARIOS[0], path: 'company nonsense' };
    expect(() => modelAnswers(bad)).toThrow();
  });

  it('produces a decision log with the outcome', () => {
    const log = decisionLog([{ nodeId: 'q_source', optionId: 'person' }], 'Screenshots');
    expect(log).toContain('Data sought: Screenshots');
    expect(log).toContain('Outcome: Not a company request');
  });
});

// Keeps the training short. Raise a cap only if there's a real reason.
describe('short wording', () => {
  it('questions', () => {
    for (const n of NODES) {
      if (n.kind !== 'question') continue;
      expect(words(n.prompt), n.id).toBeLessThanOrEqual(14);
      n.help?.forEach((h) => expect(words(h), `${n.id} help`).toBeLessThanOrEqual(30));
      for (const o of n.options) {
        expect(words(o.label), `${n.id}.${o.id}`).toBeLessThanOrEqual(8);
        if (o.hint) expect(words(o.hint), `${n.id}.${o.id} hint`).toBeLessThanOrEqual(10);
      }
    }
  });

  it('outcomes', () => {
    for (const n of NODES) {
      if (n.kind !== 'outcome') continue;
      expect(words(n.summary), `${n.id} summary`).toBeLessThanOrEqual(16);
      expect(n.steps.length, `${n.id} steps`).toBeLessThanOrEqual(3);
      [...n.steps, ...(n.pitfalls ?? [])].forEach((t) => expect(words(t), `${n.id}: ${t}`).toBeLessThanOrEqual(11));
    }
  });

  it('scenarios', () => {
    for (const s of SCENARIOS) {
      expect(words(s.brief), `${s.id} brief`).toBeLessThanOrEqual(18);
      expect(words(s.want), `${s.id} want`).toBeLessThanOrEqual(8);
      expect(words(s.takeaway), `${s.id} takeaway`).toBeLessThanOrEqual(18);
      expect(words(s.title), `${s.id} title`).toBeLessThanOrEqual(6);
    }
  });

  it('glossary', () => {
    for (const g of GLOSSARY) expect(words(g.meaning), g.term).toBeLessThanOrEqual(24);
  });
});

describe('random loop', () => {
  // Small deterministic generator so the tests are repeatable.
  const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  it('shuffle keeps every item exactly once', () => {
    const ids = SCENARIOS.map((s) => s.id);
    const out = shuffle(ids, seeded(7));
    expect(out).toHaveLength(ids.length);
    expect([...out].sort()).toEqual([...ids].sort());
  });

  it('a new round never starts with the scenario just finished', () => {
    const ids = SCENARIOS.map((s) => s.id);
    for (let seed = 1; seed < 200; seed++) {
      const last = ids[seed % ids.length];
      expect(nextRound(ids, last, seeded(seed))[0]).not.toBe(last);
    }
  });
});
