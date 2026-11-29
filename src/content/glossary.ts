/** Reference terms. Keep each meaning short. */
export const GLOSSARY: { term: string; meaning: string; ref?: string }[] = [
  { term: 'DPA Schedule 2 request', meaning: 'A request to a company to share personal data for crime or tax. The company decides.', ref: 'DPA 2018 Sch 2, para 2' },
  { term: 'Communications data', meaning: 'Who, when, where and how of a communication, plus account and device details. Never content.', ref: 'IPA 2016 s.261(5)' },
  { term: 'Entity data', meaning: 'Who or what: people, accounts, devices. For example subscriber details.', ref: 'IPA 2016 s.261(3)' },
  { term: 'Events data', meaning: 'What happened: calls, log-ins, location, scans. Crime needs serious crime.', ref: 'IPA 2016 s.261(4)' },
  { term: 'Content', meaning: 'What a communication said or showed: message text, call audio, email bodies, photos sent.', ref: 'IPA 2016 s.261(6)' },
  { term: 'Telecoms operator', meaning: 'Anyone offering a service to communicate, sign up or book online. Includes apps and Wi-Fi. Judged service by service.', ref: 'IPA 2016 s.261(10)–(13)' },
  { term: 'Postal operator', meaning: 'Anyone conveying postal items. Tracking and posting data is communications data.', ref: 'IPA 2016 s.262' },
  { term: 'Relevant subscriber data', meaning: 'Details typed in to sign up, book or log in. It is entity data.', ref: 'IPA 2016 s.261(5A)' },
  { term: 'Internet connection record', meaning: 'Which online services a device connected to, and when. Extra conditions apply.', ref: 'IPA 2016 s.62' },
  { term: 'Serious crime', meaning: 'Offences carrying 12 months or more for an adult, plus some listed offences.', ref: 'IPA 2016 s.86(2A)' },
  { term: 'Section 11 offence', meaning: 'Obtaining communications data from an operator without lawful authority. A Part 3 authorisation is the safe route.', ref: 'IPA 2016 s.11' },
  { term: 'SPoC', meaning: 'Your force’s trained communications data specialist.' },
  { term: 'OCDA', meaning: 'The independent body that authorises most police applications.' },
  { term: 'Designated senior officer', meaning: 'Can authorise urgent applications, such as a threat to life, after consulting the SPoC.', ref: 'IPA 2016 s.61A' },
  { term: 'IPA platform', meaning: 'Your force’s system for applications, such as Optica, Cycomms or Charter.' },
  { term: 'Production order', meaning: 'A court order to produce material. Often used for stored content.', ref: 'PACE 1984 Sch 1' },
  { term: 'Overseas production order', meaning: 'A court order for data held overseas. Works with US providers for serious crime.', ref: 'COPOA 2019' },
  { term: 'Vital interests', meaning: 'A basis for a company to share data to protect life. The company relies on it, not the police.', ref: 'UK GDPR Art 6(1)(d)' },
];

/** Quick comparisons for the Reference page. */
export const RULES_OF_THUMB: { dpa: string; ipa: string }[] = [
  { dpa: 'Bank statements and card payments', ipa: 'Online banking log-ins and IPs' },
  { dpa: 'CCTV, even in a phone shop', ipa: 'Call, text and cell site records' },
  { dpa: 'Marketplace sales and payments', ipa: 'Marketplace sign-up name and email' },
  { dpa: 'Hotel paper check-in card', ipa: 'Hotel Wi-Fi logs, online booking details' },
  { dpa: 'Taxi booked by phone', ipa: 'Ride or hire booked in an app' },
  { dpa: 'Car service history', ipa: 'Connected car SIM location' },
];
