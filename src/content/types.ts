/** The route a decision ends on. */
export type Route = 'DPA' | 'IPA' | 'CONTENT' | 'SPLIT' | 'NOT_A_REQUEST' | 'OTHER_BASIS' | 'NO_BASIS' | 'ADVICE';

/** What the officer picks when asked "Which route?". */
export type Choice = 'DPA' | 'IPA' | 'NEITHER' | 'ADVICE';

export interface Option {
  id: string;
  label: string;
  hint?: string;
  next: string;
}

export interface QuestionNode {
  kind: 'question';
  id: string;
  /** Short label used in the answer trail. */
  short: string;
  prompt: string;
  /** One or two short lines, shown behind "Help". */
  help?: string[];
  refs?: string[];
  options: Option[];
}

export interface OutcomeNode {
  kind: 'outcome';
  id: string;
  route: Route;
  title: string;
  summary: string;
  steps: string[];
  inDataPortal?: string;
  pitfalls?: string[];
  refs?: string[];
}

export type TreeNode = QuestionNode | OutcomeNode;

export interface Scenario {
  id: string;
  title: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  /** The case, in a sentence or two. Fictional. */
  brief: string;
  /** The data the officer wants. */
  want: string;
  /** Who holds it. */
  from: string;
  /**
   * The model answer: the option picked at each question, walked from the root of the tree.
   * For example 'company telecoms no yes entity'. `npm test` checks it ends at `expectedOutcome`.
   */
  path: string;
  expectedOutcome: string;
  /** The one thing to remember. */
  takeaway: string;
}
