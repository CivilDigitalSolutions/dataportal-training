/** Reference terms shown on the Reference page. Plain English; statutory refs for those who want them. */
export const GLOSSARY: { term: string; meaning: string; ref?: string }[] = [
  {
    term: 'DPA Schedule 2 request',
    meaning:
      'A request asking an organisation to disclose personal data because complying with certain UK GDPR provisions would be likely to prejudice preventing or detecting crime, catching or prosecuting offenders, or tax collection. It is a request: the organisation decides. This is the route DataPortal handles.',
    ref: 'DPA 2018 Schedule 2, Part 1, para 2',
  },
  {
    term: 'Communications data',
    meaning:
      'Data about a communication or the use of a communications service: who, when, where, how and how long, plus the account and device details behind it. It never includes content. It is made up of entity data and events data.',
    ref: 'IPA 2016 s.261(5)',
  },
  {
    term: 'Entity data',
    meaning: 'Who or what: the people, accounts and devices that use a service, and the links between them. Examples: subscriber name and address, billing details, IMEI, who holds a phone number or email address.',
    ref: 'IPA 2016 s.261(3)',
  },
  {
    term: 'Events data',
    meaning: 'What happened: calls, messages, sessions, logins, cell site location and parcel scans. More intrusive than entity data. For crime, it needs serious crime.',
    ref: 'IPA 2016 s.261(4)',
  },
  {
    term: 'Content',
    meaning:
      'Anything that reveals the meaning of a communication: message text, call audio, email bodies and subject lines, attachments, voicemail, and usually a web address after the domain. It is not communications data. A Part 3 IPA authorisation can’t get it.',
    ref: 'IPA 2016 s.261(6)',
  },
  {
    term: 'Telecommunications operator',
    meaning:
      'Anyone who offers or provides a service that lets people send, receive or store communications over a network. That includes phone networks, ISPs, email, messaging and social media apps, VoIP, and anyone offering Wi-Fi. A company can be an operator for one service and not for others.',
    ref: 'IPA 2016 s.261(10)–(13)',
  },
  {
    term: 'Postal operator',
    meaning: 'A person who conveys postal items. Data about an item and its journey, such as sender, recipient and tracking scans, is communications data.',
    ref: 'IPA 2016 s.262',
  },
  {
    term: 'Internet connection record (ICR)',
    meaning: 'A record of which online services a device connected to and when. It is events data, with extra conditions on when it can be acquired.',
    ref: 'IPA 2016 s.62',
  },
  {
    term: 'Serious crime (for events data)',
    meaning:
      'For a crime purpose, events data can only be acquired for serious crime. Broadly, that is an offence that can carry 12 months’ imprisonment or more for an adult, plus certain listed offences. Your SPoC will confirm.',
    ref: 'IPA 2016 s.60A, s.86(2A)',
  },
  {
    term: 'Section 11 offence',
    meaning:
      'It is an offence for a person in a public authority to knowingly or recklessly obtain communications data from a telecoms or postal operator without lawful authority. Since October 2024, s.11(3A) lists examples of lawful authority, such as a Part 3 authorisation, a court order or published data. The Government said this creates no new route round Part 3. For an investigation, apply through your SPoC and never use a DPA request.',
    ref: 'IPA 2016 s.11, s.11(3A)',
  },
  {
    term: 'Relevant subscriber data',
    meaning:
      'Information a person gives to start or keep up access to a service, such as name, address and email typed into an online registration or booking form. It is entity data. The Code’s example is the driver’s details on a hire car firm’s online booking form.',
    ref: 'IPA 2016 s.261(5A)',
  },
  {
    term: 'Designated senior officer (DSO)',
    meaning: 'A senior officer in your force who can authorise communications data requests in urgent cases, such as an immediate threat to life. The DSO must consult a SPoC first.',
    ref: 'IPA 2016 s.61A',
  },
  {
    term: 'Overseas production order (OPO)',
    meaning: 'A UK court order requiring an overseas provider to produce electronic data, including content. Under the UK–US Data Access Agreement it can be used with US providers for serious crime.',
    ref: 'Crime (Overseas Production Orders) Act 2019',
  },
  {
    term: 'SPoC',
    meaning: 'Single Point of Contact: the trained communications data specialist in your force. SPoCs advise on applications and deal with operators.',
  },
  {
    term: 'OCDA',
    meaning: 'Office for Communications Data Authorisations: the independent body that authorises most police communications data applications.',
  },
  {
    term: 'IPA platform',
    meaning: 'Your force’s own system for communications data applications, such as Optica, Cycomms or Charter. DataPortal signposts you to it and records the hand-off.',
  },
  {
    term: 'Production order',
    meaning: 'A court order requiring someone to produce material. It is often the route for stored content, or for data a company won’t disclose voluntarily.',
    ref: 'PACE 1984 Schedule 1',
  },
  {
    term: 'Vital interests',
    meaning: 'A UK GDPR legal basis that lets an organisation share data to protect someone’s life. The organisation relies on it, not the police. It is useful where no crime is suspected.',
    ref: 'UK GDPR Article 6(1)(d)',
  },
];

/** Quick rules of thumb for the Reference page. */
export const RULES_OF_THUMB: { dpa: string; ipa: string }[] = [
  { dpa: 'Bank statements and card transactions', ipa: 'Online banking log-in times and IP addresses' },
  { dpa: 'CCTV, including CCTV in a phone shop', ipa: 'Call and text records, cell site location' },
  { dpa: 'Items bought and payment for goods on an online marketplace', ipa: 'Name, email and IP addresses used to register or log in to the marketplace' },
  { dpa: 'Hotel check-in card completed at reception', ipa: 'Hotel guest Wi-Fi logs, and details typed into an online booking form' },
  { dpa: 'Gym swipe-card visits at the front desk', ipa: 'Phone, broadband, email or messaging account details, including billing for the service' },
  { dpa: 'A car’s service history at a garage', ipa: 'Location of a connected car derived from its built-in SIM' },
];
