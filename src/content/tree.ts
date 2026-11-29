import type { Choice, Route, TreeNode } from './types';

/**
 * The decision tree, used by "Guide me" and by "How to work it out" on every scenario.
 * Keep wording short: `npm test` caps the length of prompts, options and outcomes.
 *
 * CONTENT STATUS: draft. The force's communications data SPoC lead and legal / information
 * management must review it before use. See docs/research.md.
 */
export const ROOT = 'q_source';

export const NODES: TreeNode[] = [
  {
    kind: 'question',
    id: 'q_source',
    short: 'Source',
    prompt: 'Where will you get it?',
    help: ['Only asking a company needs a DPA request or an IPA application.'],
    options: [
      { id: 'company', label: 'From a company', next: 'q_operator' },
      { id: 'person', label: 'The person gives it to me', hint: 'For example a victim’s screenshots', next: 'o_not_request' },
      { id: 'device', label: 'From a seized device', next: 'o_not_request' },
    ],
  },
  {
    kind: 'question',
    id: 'q_operator',
    short: 'Operator',
    prompt: 'Is the company a phone, internet, email, app or postal provider for this data?',
    help: [
      'Think of the service the data comes from, not the whole company.',
      'Apps and websites count where people sign up, log in or book. A hire firm’s online booking form is the Code’s example.',
    ],
    refs: ['IPA 2016 s.261(10)–(13), s.262'],
    options: [
      { id: 'telecoms', label: 'Yes', hint: 'Calls, texts, internet, email, Wi-Fi, apps, online booking', next: 'q_content' },
      { id: 'postal', label: 'Yes, post or parcels', next: 'q_content' },
      { id: 'no', label: 'No', hint: 'CCTV, tills, branch or paper records', next: 'q_purpose' },
      { id: 'unsure', label: 'Not sure', next: 'q_service_test' },
    ],
  },
  {
    kind: 'question',
    id: 'q_service_test',
    short: 'Service test',
    prompt: 'Did the customer use it to message, sign up, log in or book online?',
    help: ['Yes: calls, chat, email, Wi-Fi, apps, websites. No: in person, on paper or by phone to staff.'],
    options: [
      { id: 'yes', label: 'Yes', next: 'q_content' },
      { id: 'no', label: 'No, offline only', next: 'q_purpose' },
      { id: 'unsure', label: 'Still not sure', next: 'o_advice' },
    ],
  },
  {
    kind: 'question',
    id: 'q_content',
    short: 'Content',
    prompt: 'Does it show what was said or sent?',
    help: ['Content: message text, call audio, email body, photos sent. Not content: who, when, where, how long.'],
    refs: ['IPA 2016 s.261(6)'],
    options: [
      { id: 'yes', label: 'Yes: content', next: 'o_content' },
      { id: 'no', label: 'No: who, when, where', next: 'q_relates' },
      { id: 'both', label: 'Both', next: 'o_split' },
    ],
  },
  {
    kind: 'question',
    id: 'q_relates',
    short: 'About the service',
    prompt: 'Is it about the account or how the service was used?',
    help: [
      'Yes: sign-up or booking details, log-ins, IP addresses, devices, calls.',
      'No: goods bought, payments for goods, CCTV, staff records.',
    ],
    refs: ['IPA 2016 s.261(3)–(5A)', 'Communications Data Code (June 2025)'],
    options: [
      { id: 'yes', label: 'Yes', hint: 'Sign-up, log-ins, IPs, calls', next: 'q_entity_events' },
      { id: 'no', label: 'No', hint: 'Goods, payments, CCTV, staff', next: 'q_purpose' },
      { id: 'unsure', label: 'In between', hint: 'For example journey details typed into an app', next: 'o_advice' },
    ],
  },
  {
    kind: 'question',
    id: 'q_entity_events',
    short: 'Entity or events',
    prompt: 'Who or what, or what happened?',
    help: ['Events data for crime needs serious crime. Internet connection records have extra conditions.'],
    refs: ['IPA 2016 s.60A, s.62, s.86(2A)'],
    options: [
      { id: 'entity', label: 'Who or what', hint: 'Name, address, account, device', next: 'o_ipa_entity' },
      { id: 'events', label: 'What happened', hint: 'Calls, log-ins, location, scans', next: 'o_ipa_events' },
      { id: 'icr', label: 'Sites or apps connected to', hint: 'Internet connection records', next: 'o_ipa_icr' },
    ],
  },
  {
    kind: 'question',
    id: 'q_purpose',
    short: 'Purpose',
    prompt: 'Why do you need it?',
    help: ['Schedule 2 covers three purposes only: crime, arrest or prosecution, and tax or duty.'],
    refs: ['DPA 2018 Sch 2, Part 1, para 2'],
    options: [
      { id: 'crime', label: 'Crime', hint: 'Detect, arrest or prosecute', next: 'q_prejudice' },
      { id: 'tax', label: 'Tax or duty', next: 'q_prejudice' },
      { id: 'life', label: 'Save a life, no crime', next: 'o_vital' },
      { id: 'other', label: 'Something else', hint: 'For example a civil dispute', next: 'o_no_basis' },
    ],
  },
  {
    kind: 'question',
    id: 'q_prejudice',
    short: 'Justified',
    prompt: 'Can you show it’s necessary and proportionate?',
    help: ['Ask only for the data, people and dates you need. “Useful” isn’t enough.'],
    options: [
      { id: 'yes', label: 'Yes', next: 'o_dpa' },
      { id: 'no', label: 'Not yet', hint: 'Too wide, or only “useful”', next: 'o_no_basis_dpa' },
    ],
  },

  {
    kind: 'outcome',
    id: 'o_dpa',
    route: 'DPA',
    title: 'DPA request',
    summary: 'Not communications data. Ask the company under DPA Schedule 2.',
    steps: ['Ask only for what you need.', 'State purpose, necessity and proportionality.', 'Name your supervisor.'],
    inDataPortal: 'Catalogue → tick DPA items → Schedule 2 application.',
    pitfalls: ['The company decides. If it refuses, consider a production order.'],
    refs: ['DPA 2018 Sch 2, Part 1, para 2', 'UK GDPR Art 6, 9'],
  },
  {
    kind: 'outcome',
    id: 'o_ipa_entity',
    route: 'IPA',
    title: 'IPA: entity data',
    summary: 'Communications data. Apply through your SPoC. Never use a DPA request.',
    steps: ['Apply on your IPA platform.', 'Your SPoC advises. OCDA authorises.', 'Threat to life: urgent route via your SPoC.'],
    inDataPortal: 'Catalogue → tick IPA items → go to your IPA platform.',
    pitfalls: ['Without lawful authority it’s an offence (s.11).'],
    refs: ['IPA 2016 Part 3, s.11, s.261(5A)'],
  },
  {
    kind: 'outcome',
    id: 'o_ipa_events',
    route: 'IPA',
    title: 'IPA: events data',
    summary: 'Communications data. Apply through your SPoC. Never use a DPA request.',
    steps: ['Apply on your IPA platform.', 'Crime needs serious crime (12 months or more).', 'Keep the dates short.'],
    inDataPortal: 'Catalogue → tick IPA items → go to your IPA platform.',
    pitfalls: ['Without lawful authority it’s an offence (s.11), even in an emergency.'],
    refs: ['IPA 2016 Part 3, s.11, s.60A, s.86(2A)'],
  },
  {
    kind: 'outcome',
    id: 'o_ipa_icr',
    route: 'IPA',
    title: 'IPA: internet connection records',
    summary: 'Extra conditions apply. Speak to your SPoC first.',
    steps: ['Speak to your SPoC.', 'Apply on your IPA platform.'],
    inDataPortal: 'Use the IPA hand-off.',
    refs: ['IPA 2016 s.62'],
  },
  {
    kind: 'outcome',
    id: 'o_content',
    route: 'CONTENT',
    title: 'Content: another route',
    summary: 'Content isn’t communications data. No DPA request, no IPA application.',
    steps: ['Ask your SPoC or digital unit.', 'UK stored content: production order.', 'US provider: overseas production order.'],
    inDataPortal: 'Not handled.',
    refs: ['PACE 1984 Sch 1', 'Crime (Overseas Production Orders) Act 2019'],
  },
  {
    kind: 'outcome',
    id: 'o_split',
    route: 'SPLIT',
    title: 'Split it',
    summary: 'IPA for who and when. Another route for content.',
    steps: ['IPA for who, when and where.', 'Production order for content.', 'Check if the victim can supply it.'],
    inDataPortal: 'IPA hand-off for the communications data only.',
  },
  {
    kind: 'outcome',
    id: 'o_not_request',
    route: 'NOT_A_REQUEST',
    title: 'Not a company request',
    summary: 'You’re not asking a company, so no DPA or IPA.',
    steps: ['Record and exhibit what you’re given.', 'Seized device: digital forensics.', 'Need provider records? Start again.'],
    inDataPortal: 'Not handled.',
    pitfalls: ['Don’t log in to a victim’s account yourself. Ask your SPoC.'],
  },
  {
    kind: 'outcome',
    id: 'o_vital',
    route: 'OTHER_BASIS',
    title: 'Ask to protect life',
    summary: 'No crime, so no Schedule 2. The company may still help to protect life.',
    steps: ['Call the company’s emergency line.', 'Record the risk and what you got.', 'Need phone data? Urgent IPA via your SPoC.'],
    inDataPortal: 'Not a Schedule 2 application.',
    refs: ['UK GDPR Art 6(1)(d)'],
  },
  {
    kind: 'outcome',
    id: 'o_no_basis',
    route: 'NO_BASIS',
    title: 'No route',
    summary: 'No crime or tax purpose. Don’t send a request.',
    steps: ['Check for an offence.', 'Civil? The parties go to court.', 'Unsure? Ask your supervisor.'],
    inDataPortal: 'Don’t raise an application.',
  },
  {
    kind: 'outcome',
    id: 'o_no_basis_dpa',
    route: 'NO_BASIS',
    title: 'Not ready',
    summary: 'You can’t justify it yet. Narrow it first.',
    steps: ['Narrow the data, people and dates.', 'Try a less intrusive way.', 'Return when you can justify it.'],
    inDataPortal: 'Save a draft while you work it out.',
  },
  {
    kind: 'outcome',
    id: 'o_advice',
    route: 'ADVICE',
    title: 'Ask your SPoC',
    summary: 'Unclear. Don’t send a DPA request “just in case”.',
    steps: ['Describe the company, service and data.', 'Record their advice.'],
    inDataPortal: 'Hold off.',
  },
];

export const NODE_MAP: Record<string, TreeNode> = Object.fromEntries(NODES.map((n) => [n.id, n]));

export const ROUTE_LABEL: Record<string, string> = {
  DPA: 'DPA',
  IPA: 'IPA',
  CONTENT: 'Content',
  SPLIT: 'Split',
  NOT_A_REQUEST: 'Not a request',
  OTHER_BASIS: 'Protect life',
  NO_BASIS: 'No route',
  ADVICE: 'Ask SPoC',
};

/** The four buttons the officer chooses from on every scenario. */
export const CHOICES: { id: Choice; label: string; hint: string }[] = [
  { id: 'DPA', label: 'DPA request', hint: 'Ask the company' },
  { id: 'IPA', label: 'IPA application', hint: 'Through your SPoC' },
  { id: 'NEITHER', label: 'Neither', hint: 'Other route, or not ready' },
  { id: 'ADVICE', label: 'Ask my SPoC', hint: 'Not sure' },
];

/** Which button is right for an outcome. */
export function choiceFor(route: Route): Choice {
  if (route === 'DPA') return 'DPA';
  if (route === 'IPA') return 'IPA';
  if (route === 'ADVICE') return 'ADVICE';
  return 'NEITHER';
}
