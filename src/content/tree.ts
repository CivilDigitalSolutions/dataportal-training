import type { TreeNode } from './types';

/**
 * The decision tree. Every scenario is walked through this one tree, so changing a
 * question here changes the training everywhere. `npm test` checks that every scenario's
 * model answer still reaches its expected outcome and that no node is orphaned.
 *
 * CONTENT STATUS: draft training material. It must be reviewed by the force's
 * communications data SPoC lead and legal / information management before use.
 */
export const ROOT = 'q_source';

export const NODES: TreeNode[] = [
  // ───────────────────────────── Questions ─────────────────────────────
  {
    kind: 'question',
    id: 'q_source',
    short: 'Where it comes from',
    prompt: 'Where will you get the data from?',
    help: [
      'DPA Schedule 2 requests and IPA authorisations are both ways of getting data from an organisation that holds it.',
      'If the person shows or gives you their own material, or the data is on a device you have lawfully seized, you are not asking a company for anything. Neither route applies.',
    ],
    options: [
      { id: 'company', label: 'A company or organisation that holds it', hint: 'For example a bank, shop, phone network, app, hotel or courier' },
      { id: 'person', label: 'The person it belongs to gives it to me', hint: 'For example a victim shows you their call log, screenshots or bank app' },
      { id: 'device', label: 'A device in police possession', hint: 'A phone or laptop that has been seized or handed in' },
    ].map((o) => ({ ...o, next: o.id === 'company' ? 'q_operator' : 'o_not_request' })),
  },
  {
    kind: 'question',
    id: 'q_operator',
    short: 'Telecoms or postal operator?',
    prompt: 'For the service this data comes from, is the holder acting as a telecommunications or postal operator?',
    help: [
      'A telecommunications operator is anyone who offers or provides a telecommunication service: a service that lets people send, receive or store communications over a network. It is much wider than phone companies.',
      'It includes mobile and landline networks, broadband providers, email providers, messaging and social media apps, VoIP services, and anyone offering Wi-Fi to the public or to guests.',
      'The test applies service by service. A ride-hailing app is an operator for its in-app calls and messages, but not for its trip records. A hotel is an operator for its guest Wi-Fi, but not for its booking register.',
      'Online forms count. The Code of Practice treats a company as a telecoms operator for the app or website customers use to register, log in or book. A hire car firm’s online booking form is its example.',
      'A postal operator conveys postal items. Data about the item and its journey (sender, recipient, tracking scans) is treated like communications data.',
    ],
    refs: ['IPA 2016 s.261(10)–(13): telecommunications operator and service', 'IPA 2016 s.262: postal operator'],
    options: [
      { id: 'telecoms', label: 'Yes, a telecommunications service', hint: 'Calls, texts, internet, email, messaging, Wi-Fi, or an app or website people register, log in or book on', next: 'q_content' },
      { id: 'postal', label: 'Yes, a postal service', hint: 'Data about a postal item or parcel and its journey', next: 'q_content' },
      { id: 'no', label: 'No', hint: 'The data comes from a part of the business with no communications, log-in or online booking element, such as in-store CCTV, card payments, branch records or swipe cards', next: 'q_purpose' },
      { id: 'unsure', label: 'I’m not sure', next: 'q_service_test' },
    ],
  },
  {
    kind: 'question',
    id: 'q_service_test',
    short: 'Communications service test',
    prompt: 'Does the specific service this data comes from let people communicate over a network, or register, log in or book online?',
    help: [
      'Think about the part of the business the data comes from, not the company as a whole.',
      'Yes: calls, texts, chat, in-app messaging or masked calls, email, voicemail, internet or Wi-Fi access, and apps or websites where people create accounts, log in or book.',
      'No: things done in person, on paper or by phone, such as in-store CCTV, a card swipe at a till, a branch visit or a paper signing-in sheet.',
    ],
    refs: ['IPA 2016 s.261(11)'],
    options: [
      { id: 'yes', label: 'Yes, it is a communications or online service', next: 'q_content' },
      { id: 'no', label: 'No, it is an offline service', next: 'q_purpose' },
      { id: 'unsure', label: 'Still not sure', next: 'o_advice' },
    ],
  },
  {
    kind: 'question',
    id: 'q_content',
    short: 'Content or not?',
    prompt: 'Does the data reveal the meaning of a communication: what was said, written or shown?',
    help: [
      'Content is anything that reveals what a communication meant. Communications data is about the communication: who, when, where, how and how long.',
      'Content: message text, call audio, voicemail, email bodies and subject lines, attachments, photos or videos sent, and usually a full web address after the domain name.',
      'Not content: phone numbers, account and subscriber details, times and durations, cell sites, IP addresses, email addresses of sender and recipient, login records, parcel tracking scans.',
    ],
    refs: ['IPA 2016 s.261(5)–(6): communications data and content'],
    options: [
      { id: 'yes', label: 'Yes, it is content', hint: 'What was said, written or shown', next: 'o_content' },
      { id: 'no', label: 'No, it is about the communication or the account', hint: 'Who, when, where, how', next: 'q_relates' },
      { id: 'both', label: 'Both: I want the content and the details around it', hint: 'For example a full message export with times and text', next: 'o_split' },
    ],
  },
  {
    kind: 'question',
    id: 'q_relates',
    short: 'Relates to the service?',
    prompt: 'Does the data relate to the telecoms or postal service itself: the account, the people or devices using it, or the communications sent over it?',
    help: [
      'Communications data: details given to register, book or log in (name, address, email, phone number), billing for the service itself, devices, IP addresses, log-in times, sessions, calls, messages and postal items.',
      'Not communications data: what someone bought and how they paid for goods, and the company’s other records, such as CCTV in its shops, staff records or building access logs. The IPA doesn’t apply to these.',
      'Some data is genuinely in between, such as journey details typed into a booking app. Don’t guess. Get SPoC advice.',
    ],
    refs: ['IPA 2016 s.261(3)–(5A): entity data, events data and relevant subscriber data', 'Communications Data Code of Practice (June 2025)'],
    options: [
      { id: 'yes', label: 'Yes, it is about the account or how the service was used', hint: 'Registration or booking details, log-ins, IP addresses, devices, communications', next: 'q_entity_events' },
      { id: 'no', label: 'No, it is about goods, payments for goods or other business records', hint: 'For example items bought, card payments for goods, CCTV in a phone shop, staff rotas', next: 'q_purpose' },
      { id: 'unsure', label: 'It’s somewhere in between', hint: 'For example journey details entered in a ride-hailing app', next: 'o_advice' },
    ],
  },
  {
    kind: 'question',
    id: 'q_entity_events',
    short: 'Entity or events data?',
    prompt: 'Is the data about who or what (the account, person or device), or about something that happened (a specific communication or event)?',
    help: [
      'Entity data describes the people, accounts and devices, and the links between them. It is less intrusive.',
      'Events data describes things that happened on the system: calls made, messages sent, sessions, locations, logins. It is more intrusive and, for crime, needs the offence to be serious crime.',
      'Internet connection records (which online services a device connected to) are a kind of events data with their own extra restrictions.',
    ],
    refs: ['IPA 2016 s.261(3)–(4)', 'IPA 2016 s.60A and s.86(2A): serious crime', 'IPA 2016 s.62: internet connection records'],
    options: [
      { id: 'entity', label: 'Who or what', hint: 'Subscriber or registration details, billing for the service, IMEI/IMSI, who holds a number, email address or username', next: 'o_ipa_entity' },
      { id: 'events', label: 'What happened', hint: 'Call and text records, cell site, IP sessions, login history, message times, parcel tracking', next: 'o_ipa_events' },
      { id: 'icr', label: 'Which websites or online services a device connected to', hint: 'Internet connection records held by a broadband or mobile provider', next: 'o_ipa_icr' },
    ],
  },
  {
    kind: 'question',
    id: 'q_purpose',
    short: 'Purpose',
    prompt: 'Why do you need the data?',
    help: [
      'The Schedule 2 exemption that DataPortal uses only covers three purposes: (a) preventing or detecting crime, (b) arresting or prosecuting offenders, and (c) assessing or collecting a tax or duty.',
      'Protecting someone’s life when no crime is suspected is a real and urgent need, but it is not one of those three purposes. The company needs a different legal basis to share.',
    ],
    refs: ['DPA 2018 Schedule 2, Part 1, para 2'],
    options: [
      { id: 'crime', label: 'To prevent or detect crime, or arrest or prosecute someone', hint: 'Purposes (a) and (b), including eliminating a suspect', next: 'q_prejudice' },
      { id: 'tax', label: 'To assess or collect a tax or duty', hint: 'Purpose (c)', next: 'q_prejudice' },
      { id: 'life', label: 'To protect someone’s life or safety, with no crime suspected', hint: 'For example a vulnerable missing person', next: 'o_vital' },
      { id: 'other', label: 'Something else', hint: 'For example a civil dispute, or background with no link to an offence', next: 'o_no_basis' },
    ],
  },
  {
    kind: 'question',
    id: 'q_prejudice',
    short: 'Necessity and prejudice',
    prompt: 'Can you explain why the data is necessary, why not getting it would be likely to prejudice that purpose, and why asking for it is proportionate?',
    help: [
      'A Schedule 2 request asks the company to set aside parts of UK GDPR because complying with them would be likely to prejudice the purpose. You must be able to say why.',
      'Necessary: you cannot reasonably get what you need another, less intrusive way.',
      'Likely to prejudice: without it, the investigation would be harmed. "It would be useful" is not enough.',
      'Proportionate: you are asking only for the data, people and date range you need.',
    ],
    refs: ['DPA 2018 Schedule 2, Part 1, para 2(1)'],
    options: [
      { id: 'yes', label: 'Yes, I can justify all three', next: 'o_dpa' },
      { id: 'no', label: 'No, or not yet', hint: 'It would just be useful, or the scope is very wide', next: 'o_no_basis_dpa' },
    ],
  },

  // ───────────────────────────── Outcomes ─────────────────────────────
  {
    kind: 'outcome',
    id: 'o_dpa',
    route: 'DPA',
    title: 'DPA 2018 Schedule 2 request',
    summary: 'This is not communications data, and you have a Schedule 2 purpose you can justify. Ask the company for it with a Schedule 2, Part 1, paragraph 2 request.',
    steps: [
      'Ask only for the data items, people and dates you need.',
      'Record the purpose: (a), (b) or (c).',
      'Explain necessity, likely prejudice and proportionality in your own words, specific to this case.',
      'Name your supervisor.',
      'Ask the company not to tell the data subject, if telling them would prejudice the investigation.',
      'Remember the company decides. It needs its own lawful basis to share (often legitimate interests), and for health or other special category data a condition such as DPA Schedule 1 paragraph 10.',
    ],
    inDataPortal: 'Find the company in the catalogue, tick the items in the DPA list and complete the Schedule 2 application. DataPortal generates the signed PDF and sends the company a secure link.',
    pitfalls: [
      'A Schedule 2 request is a request, not a power. The company decides whether to disclose. If it refuses, consider a production order or another statutory power.',
      'Special category data (for example health records) needs extra care. Check force policy before asking.',
    ],
    refs: ['DPA 2018 Schedule 2, Part 1, para 2', 'UK GDPR Articles 6 and 9; DPA 2018 Schedule 1 para 10', 'PACE 1984 Schedule 1 (production orders) if refused'],
  },
  {
    kind: 'outcome',
    id: 'o_ipa_entity',
    route: 'IPA',
    title: 'IPA 2016: communications data (entity data)',
    summary: 'This is entity data held by a telecoms or postal operator. It must be acquired with an authorisation under Part 3 of the Investigatory Powers Act, through your force’s SPoC. Do not ask for it under the DPA.',
    steps: [
      'Submit an application on your force’s IPA platform (for example Optica, Cycomms or Charter).',
      'Your SPoC will advise on the application and the operator.',
      'Authorisation is normally by the Office for Communications Data Authorisations (OCDA). In urgent cases, such as an immediate threat to life, a designated senior officer in your force can authorise after consulting the SPoC.',
      'Entity data can be acquired for any of the statutory purposes. It does not need to meet the serious crime threshold.',
    ],
    inDataPortal: 'On the company’s catalogue page, tick the items in the IPA list and use “Go to my force’s IPA platform”. DataPortal records the hand-off but does not process the request.',
    pitfalls: [
      'Don’t ask for it with a DPA request. Obtaining communications data from an operator without lawful authority is an offence (s.11). The company being willing to help, or the account holder agreeing, doesn’t replace an IPA authorisation.',
      'Registration and booking details entered online, and billing for the service itself, are entity data even though they look like ordinary customer records.',
    ],
    refs: ['IPA 2016 Part 3', 'IPA 2016 s.261(5A): relevant subscriber data', 'IPA 2016 s.11 and s.11(3A): unlawfully obtaining communications data, and lawful authority', 'IPA 2016 s.12: general information powers removed'],
  },
  {
    kind: 'outcome',
    id: 'o_ipa_events',
    route: 'IPA',
    title: 'IPA 2016: communications data (events data)',
    summary: 'This is events data held by a telecoms or postal operator. It must be acquired with an authorisation under Part 3 of the Investigatory Powers Act, through your force’s SPoC. Do not ask for it under the DPA.',
    steps: [
      'Submit an application on your force’s IPA platform (for example Optica, Cycomms or Charter).',
      'For a crime purpose, events data needs the offence to be serious crime. Broadly, that means an offence that can carry 12 months’ imprisonment or more, plus some listed offences. Your SPoC will confirm.',
      'Keep the time period as short as the investigation allows. Events data is more intrusive than entity data.',
      'In urgent cases, such as an immediate threat to life, a designated senior officer in your force can authorise after consulting the SPoC.',
    ],
    inDataPortal: 'On the company’s catalogue page, tick the items in the IPA list and use “Go to my force’s IPA platform”. DataPortal records the hand-off but does not process the request.',
    pitfalls: [
      'Don’t ask for it with a DPA request, even in an emergency. Obtaining communications data without lawful authority is an offence (s.11). Use the urgent IPA process.',
      'If the offence is not serious crime, events data cannot be acquired for that crime purpose. Entity data may still be possible.',
    ],
    refs: ['IPA 2016 Part 3', 'IPA 2016 s.60A and s.86(2A): serious crime', 'IPA 2016 s.11'],
  },
  {
    kind: 'outcome',
    id: 'o_ipa_icr',
    route: 'IPA',
    title: 'IPA 2016: internet connection records',
    summary: 'Internet connection records are communications data with extra restrictions. Acquire them only under Part 3 of the IPA, through your SPoC, and expect tighter tests.',
    steps: [
      'Speak to your SPoC before applying. ICRs can only be acquired for limited purposes, such as identifying who used a service at a known time, or which services a known person used.',
      'Submit the application on your force’s IPA platform.',
      'Expect to justify the purpose against the specific conditions in section 62.',
    ],
    inDataPortal: 'Use the IPA hand-off from the company’s catalogue page. DataPortal does not process ICR requests.',
    pitfalls: ['ICRs show which services were connected to, not what was viewed. A full web address after the domain name is usually content.'],
    refs: ['IPA 2016 s.62', 'IPA 2016 Part 3'],
  },
  {
    kind: 'outcome',
    id: 'o_content',
    route: 'CONTENT',
    title: 'Content: neither a DPA request nor an IPA authorisation',
    summary: 'The content of a communication is not communications data, so a Part 3 IPA authorisation cannot get it. It is also not something to ask a communications provider for with a Schedule 2 request.',
    steps: [
      'Stop, and speak to your SPoC or digital investigations unit before contacting the provider.',
      'Stored content held in the UK is usually obtained with a production order (for example under PACE Schedule 1).',
      'Content held by US providers can be sought with an overseas production order under the UK–US Data Access Agreement, for serious crime. Elsewhere, mutual legal assistance may be needed.',
      'Content in the course of transmission can only be intercepted under a warrant (IPA Part 2). That is not for routine investigations.',
      'If the person can show you the content on their own device, consider getting it from them instead.',
    ],
    inDataPortal: 'Not handled in DataPortal.',
    pitfalls: ['Email subject lines, message text, photos sent and voicemails are all content, even though they are “just a line or two”.'],
    refs: ['IPA 2016 s.261(6): content', 'IPA 2016 s.6 and Part 2: lawful interception', 'PACE 1984 Schedule 1', 'Crime (Overseas Production Orders) Act 2019'],
  },
  {
    kind: 'outcome',
    id: 'o_split',
    route: 'SPLIT',
    title: 'Split it: IPA for the communications data, a separate route for the content',
    summary: 'You want two different things. The communications data (who, when, where) goes through the IPA. The content (what was said) needs a separate lawful route. Never bundle them into one DPA request.',
    steps: [
      'Apply for the communications data on your force’s IPA platform, through your SPoC.',
      'Get advice from your SPoC or digital investigations unit on the right route for the content, such as a production order.',
      'Check whether the person can give you the content from their own device. That is often quicker.',
    ],
    inDataPortal: 'Use the IPA hand-off for the communications data only. Content is not handled in DataPortal.',
    refs: ['IPA 2016 s.261(5)–(6)', 'IPA 2016 Part 3'],
  },
  {
    kind: 'outcome',
    id: 'o_not_request',
    route: 'NOT_A_REQUEST',
    title: 'Not a request to a company',
    summary: 'You are not asking an organisation for anything, so neither a DPA Schedule 2 request nor an IPA authorisation is needed for this material.',
    steps: [
      'If the person gives you their own material, record it properly and exhibit it, with their agreement.',
      'If the data is on a seized device, examining it is a digital forensics matter. Make sure you have the authority to examine it and that the examination is within scope.',
      'If you need verified records direct from the provider, or records for another number or account, that is a new request. Start again with the company as the source.',
    ],
    inDataPortal: 'Not handled in DataPortal.',
    pitfalls: ['Asking the person to log in so that you can download data from the provider’s systems yourself can amount to acquiring it from the operator. Get SPoC advice first.'],
  },
  {
    kind: 'outcome',
    id: 'o_vital',
    route: 'OTHER_BASIS',
    title: 'Not a Schedule 2 purpose: ask for help to protect life',
    summary: 'Schedule 2, paragraph 2 only covers crime and tax. If no crime is suspected, the company may still be able to share data to protect someone’s life, but under a different legal basis that it decides on.',
    steps: [
      'Contact the company’s emergency or law enforcement line and explain the risk to life.',
      'The company may disclose to protect someone’s vital interests (UK GDPR Article 6(1)(d)). That is its decision, not a power you hold.',
      'Record the risk, what you asked for and why, and what you received.',
      'If you need communications data (for example a missing person’s phone location), that is still an IPA matter. The IPA has an urgent route for threat to life. Go to your SPoC.',
    ],
    inDataPortal: 'Not handled as a Schedule 2 application. Follow your force’s missing person and safeguarding procedures.',
    refs: ['UK GDPR Article 6(1)(d)', 'DPA 2018 Schedule 2, Part 1, para 2'],
  },
  {
    kind: 'outcome',
    id: 'o_no_basis',
    route: 'NO_BASIS',
    title: 'No lawful route here',
    summary: 'This is not a Schedule 2 purpose and not an IPA matter, so neither route applies. Do not send a request.',
    steps: [
      'Check whether there is an offence after all. If there is, go back and choose that purpose.',
      'If it is a civil matter, the parties may need to apply to the court themselves.',
      'If you are unsure, speak to your supervisor or force information management team.',
    ],
    inDataPortal: 'Do not raise an application.',
  },
  {
    kind: 'outcome',
    id: 'o_no_basis_dpa',
    route: 'NO_BASIS',
    title: 'Not ready for a Schedule 2 request',
    summary: 'A Schedule 2 request needs you to show necessity, likely prejudice and proportionality. Without them, the company should refuse, and the request should not be signed off.',
    steps: [
      'Narrow the request to the data, people and dates you actually need.',
      'Check whether you can get the information another, less intrusive way.',
      'When you can explain why not getting it would harm the investigation, come back and complete the request.',
    ],
    inDataPortal: 'You can save the application as a draft in DataPortal while you work out the justification.',
  },
  {
    kind: 'outcome',
    id: 'o_advice',
    route: 'ADVICE',
    title: 'Get SPoC advice before sending anything',
    summary: 'You can’t yet tell whether this is communications data. Don’t default to a DPA request “just in case”. If it is communications data, getting it without IPA authority is an offence.',
    steps: [
      'Contact your force’s communications data SPoC and describe the company, the service and the data you want.',
      'Record their advice and the route they recommend.',
      'If it turns out not to be communications data, come back and complete the DPA route.',
    ],
    inDataPortal: 'Hold off. Check whether the company’s catalogue entry lists the item as DPA or IPA. If it doesn’t, suggest an edit once your SPoC confirms.',
  },
];

export const NODE_MAP: Record<string, TreeNode> = Object.fromEntries(NODES.map((n) => [n.id, n]));

export const ROUTE_LABEL: Record<string, string> = {
  DPA: 'DPA Schedule 2',
  IPA: 'IPA communications data',
  CONTENT: 'Content: other route',
  SPLIT: 'Split: IPA + other route',
  NOT_A_REQUEST: 'Not a request',
  OTHER_BASIS: 'Other legal basis',
  NO_BASIS: 'No route',
  ADVICE: 'Get SPoC advice',
};
