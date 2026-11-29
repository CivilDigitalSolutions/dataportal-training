/** The route a decision ends on. DPA and IPA mirror DataPortal's two routes; the rest are "neither". */
export type Route = 'DPA' | 'IPA' | 'CONTENT' | 'SPLIT' | 'NOT_A_REQUEST' | 'OTHER_BASIS' | 'NO_BASIS' | 'ADVICE';

export interface Option {
  id: string;
  label: string;
  /** Examples shown under the option. */
  hint?: string;
  next: string;
}

export interface QuestionNode {
  kind: 'question';
  id: string;
  /** Short label used in the decision log and breadcrumbs. */
  short: string;
  prompt: string;
  /** Plain-English guidance, shown behind "Help me decide". */
  help?: string[];
  /** Statutory references for this question. */
  refs?: string[];
  options: Option[];
}

export interface OutcomeNode {
  kind: 'outcome';
  id: string;
  route: Route;
  title: string;
  summary: string;
  /** What the officer should do next. */
  steps: string[];
  /** How this maps onto DataPortal, if at all. */
  inDataPortal?: string;
  /** Things that commonly go wrong at this outcome. */
  pitfalls?: string[];
  refs?: string[];
}

export type TreeNode = QuestionNode | OutcomeNode;

export interface ScenarioStep {
  /** The option the model answer picks at this node. */
  option: string;
  /** Why, in the context of this scenario. */
  why: string;
}

export interface Scenario {
  id: string;
  title: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  /** The situation, as the officer would meet it. */
  brief: string;
  /** The specific data the officer wants. */
  dataWanted: string;
  /** Who holds it. Fictional companies only. */
  holder: string;
  tags: string[];
  /** Model answer: the expected option at every node on the correct path, keyed by node id. */
  path: Record<string, ScenarioStep>;
  expectedOutcome: string;
  /** The one thing to remember from this scenario. */
  takeaway: string;
}
