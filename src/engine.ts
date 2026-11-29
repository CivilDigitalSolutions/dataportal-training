import { NODE_MAP, ROOT } from './content/tree';
import type { OutcomeNode, QuestionNode, Scenario, TreeNode } from './content/types';

/** One answered question. */
export interface Answer {
  nodeId: string;
  optionId: string;
}

export function node(id: string): TreeNode {
  const n = NODE_MAP[id];
  if (!n) throw new Error(`Unknown node: ${id}`);
  return n;
}

export function question(id: string): QuestionNode {
  const n = node(id);
  if (n.kind !== 'question') throw new Error(`${id} is not a question`);
  return n;
}

/** The node the officer is on after giving these answers, starting at the root. */
export function currentNode(answers: Answer[]): TreeNode {
  let id = ROOT;
  for (const a of answers) {
    const q = question(id);
    if (q.id !== a.nodeId) throw new Error(`Answer for ${a.nodeId} given at ${q.id}`);
    const opt = q.options.find((o) => o.id === a.optionId);
    if (!opt) throw new Error(`Unknown option ${a.optionId} at ${q.id}`);
    id = opt.next;
  }
  return node(id);
}

/** Follows a scenario's model answer from the root. Returns the answers and where it ends. */
export function modelAnswers(s: Scenario): { answers: Answer[]; end: TreeNode } {
  const answers: Answer[] = [];
  let n = node(ROOT);
  const seen = new Set<string>();
  while (n.kind === 'question') {
    if (seen.has(n.id)) throw new Error(`Loop at ${n.id}`);
    seen.add(n.id);
    const step = s.path[n.id];
    if (!step) break;
    answers.push({ nodeId: n.id, optionId: step.option });
    n = currentNode(answers);
  }
  return { answers, end: n };
}

export interface StepReview {
  nodeId: string;
  prompt: string;
  chosen?: string;
  expected?: string;
  correct: boolean;
  why?: string;
}

export interface Grade {
  correct: boolean;
  outcome: OutcomeNode;
  expected: OutcomeNode;
  /** The model path, each step compared with what the officer chose there (if they reached it). */
  steps: StepReview[];
  /** Questions answered correctly out of those on the model path. */
  score: number;
  total: number;
}

export function grade(s: Scenario, answers: Answer[]): Grade {
  const end = currentNode(answers);
  if (end.kind !== 'outcome') throw new Error('Scenario not finished');
  const expected = node(s.expectedOutcome) as OutcomeNode;
  const chosen = new Map(answers.map((a) => [a.nodeId, a.optionId]));
  const steps = modelAnswers(s).answers.map((m): StepReview => {
    const q = question(m.nodeId);
    const pick = chosen.get(m.nodeId);
    return {
      nodeId: m.nodeId,
      prompt: q.prompt,
      chosen: pick ? q.options.find((o) => o.id === pick)?.label : undefined,
      expected: q.options.find((o) => o.id === m.optionId)?.label,
      correct: pick === m.optionId,
      why: s.path[m.nodeId]?.why,
    };
  });
  const score = steps.filter((x) => x.correct).length;
  return { correct: end.id === expected.id, outcome: end, expected, steps, score, total: steps.length };
}

/** A plain-text decision log the officer can paste into case notes. */
export function decisionLog(answers: Answer[], context?: string): string {
  const end = currentNode(answers);
  const lines = ['DataPortal Training: route decision', `Date: ${new Date().toLocaleString('en-GB')}`];
  if (context?.trim()) lines.push(`Data sought: ${context.trim()}`);
  lines.push('');
  answers.forEach((a, i) => {
    const q = question(a.nodeId);
    lines.push(`${i + 1}. ${q.prompt}`, `   → ${q.options.find((o) => o.id === a.optionId)?.label}`);
  });
  if (end.kind === 'outcome') lines.push('', `Outcome: ${end.title}`, end.summary);
  lines.push('', 'Training aid only. Confirm the route with your SPoC or supervisor before acting.');
  return lines.join('\n');
}
