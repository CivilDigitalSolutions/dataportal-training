import { describe, expect, it } from 'vitest';
import { NODES, NODE_MAP, ROOT } from '../src/content/tree';
import { SCENARIOS } from '../src/content/scenarios';
import { currentNode, decisionLog, grade, modelAnswers } from '../src/engine';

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

  it('every outcome is used by at least one scenario, except the advice fallback', () => {
    const used = new Set(SCENARIOS.map((s) => s.expectedOutcome));
    const unused = NODES.filter((n) => n.kind === 'outcome' && !used.has(n.id)).map((n) => n.id);
    expect(unused.filter((id) => !['o_advice', 'o_ipa_icr'].includes(id))).toEqual([]);
  });
});

describe('scenarios', () => {
  it('have unique ids', () => {
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
  });

  for (const s of SCENARIOS) {
    it(`${s.id}: model answer reaches ${s.expectedOutcome} and uses every step`, () => {
      const { answers, end } = modelAnswers(s);
      expect(end.id).toBe(s.expectedOutcome);
      expect(answers.map((a) => a.nodeId).sort()).toEqual(Object.keys(s.path).sort());
      const g = grade(s, answers);
      expect(g.correct).toBe(true);
      expect(g.score).toBe(g.total);
    });
  }
});

describe('grading', () => {
  it('marks a wrong turn and the wrong outcome', () => {
    const s = SCENARIOS.find((x) => x.id === 'unknown-caller')!;
    // The classic mistake: treating a phone network's subscriber records like any other company's.
    const answers = [
      { nodeId: 'q_source', optionId: 'company' },
      { nodeId: 'q_operator', optionId: 'no' },
      { nodeId: 'q_purpose', optionId: 'crime' },
      { nodeId: 'q_prejudice', optionId: 'yes' },
    ];
    const g = grade(s, answers);
    expect(g.correct).toBe(false);
    expect(g.outcome.id).toBe('o_dpa');
    expect(g.expected.id).toBe('o_ipa_entity');
    expect(g.steps.find((x) => x.nodeId === 'q_operator')?.correct).toBe(false);
    expect(g.score).toBe(1);
  });

  it('rejects answers that do not follow the tree', () => {
    expect(() => currentNode([{ nodeId: 'q_content', optionId: 'yes' }])).toThrow();
  });

  it('produces a decision log with the outcome', () => {
    const log = decisionLog([{ nodeId: 'q_source', optionId: 'person' }], 'Screenshots');
    expect(log).toContain('Data sought: Screenshots');
    expect(log).toContain('Outcome: Not a request to a company');
  });
});
