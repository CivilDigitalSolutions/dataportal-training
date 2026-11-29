import { CHOICES, NODE_MAP, ROOT, choiceFor } from './content/tree';
import type { Choice, OutcomeNode, QuestionNode, Scenario, TreeNode } from './content/types';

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

/** Follows a scenario's model answer from the root. Throws if it doesn't fit the tree. */
export function modelAnswers(s: Scenario): { answers: Answer[]; end: TreeNode } {
  const answers: Answer[] = [];
  let n = node(ROOT);
  for (const token of s.path.trim().split(/[\s,]+/)) {
    if (n.kind !== 'question') throw new Error(`${s.id}: path goes past an outcome at "${token}"`);
    if (!n.options.some((o) => o.id === token)) throw new Error(`${s.id}: "${token}" is not an option at ${n.id}`);
    answers.push({ nodeId: n.id, optionId: token });
    n = currentNode(answers);
  }
  return { answers, end: n };
}

export interface Result {
  correct: boolean;
  picked: Choice;
  /** The right button. */
  right: Choice;
  /** The outcome the model answer reaches. */
  outcome: OutcomeNode;
}

/** Marks the officer's pick against the model answer. */
export function checkChoice(s: Scenario, picked: Choice): Result {
  const { end } = modelAnswers(s);
  if (end.kind !== 'outcome') throw new Error(`${s.id}: model answer doesn't reach an outcome`);
  const right = choiceFor(end.route);
  return { correct: picked === right, picked, right, outcome: end };
}

export function choiceLabel(c: Choice): string {
  return CHOICES.find((x) => x.id === c)?.label ?? c;
}

/** "How to work it out": each question and the model answer, in a few words. */
export function workings(s: Scenario): { q: string; a: string }[] {
  return modelAnswers(s).answers.map((a) => {
    const q = question(a.nodeId);
    return { q: q.short, a: q.options.find((o) => o.id === a.optionId)?.label ?? a.optionId };
  });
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
