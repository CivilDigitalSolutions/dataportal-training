# DPA 2018 Schedule 2 vs IPA 2016 Part 3: applying for data

**Research note for reviewers of the DataPortal Training content.** Compiled November 2026. This is not legal advice. Every statement here needs confirming against the current statute and Code by the force's communications data SPoC lead and legal / information management before the training goes live.

**How this was researched.** Web searches of legislation.gov.uk, gov.uk (Home Office Codes of Practice), ico.org.uk and secondary commentary. The research tools could not open those sites directly, so findings rely on search excerpts of those primary sources. Items marked **[verify]** could not be confirmed word for word.

---

## 1. The core difference in one table

| | **DPA 2018 Schedule 2, Part 1, para 2** (DataPortal route) | **IPA 2016 Part 3** (force IPA platform) |
|---|---|---|
| **What it is** | An *exemption* the holder (the controller) can rely on, to set aside UK GDPR transparency and some rights so that it can disclose to police | A *statutory authorisation* that gives the police lawful authority to obtain communications data |
| **What it covers** | Any personal data, *except* communications data held by a telecoms or postal operator | Communications data (entity and events data) held by or obtainable from a telecoms or postal operator. Never content |
| **Purposes** | (a) prevention or detection of crime; (b) apprehension or prosecution of offenders; (c) assessment or collection of a tax or duty | The statutory purposes in s.60A / s.61 / s.61A. For **events data** for crime, the purpose must be **serious crime**; for **entity data**, crime or disorder is enough |
| **Test** | Applying the listed UK GDPR provisions would be *likely to prejudice* the purpose. The request must also be necessary and proportionate | Necessary and proportionate for a statutory purpose, considered by an independent authoriser |
| **Who decides** | **The company.** It is permissive: the controller may refuse, and decides case by case | **The authoriser:** the Office for Communications Data Authorisations (OCDA), or a designated senior officer (DSO) in urgent cases (s.61A). The operator must comply with a valid authorisation |
| **Who applies** | The investigating officer, with a supervisor named | The applicant, through the force's **SPoC**. The DSO **must consult a SPoC** before authorising under s.61/61A |
| **Urgency** | No urgent process; the company decides how fast to respond | Urgent DSO authorisation under s.61A. The Code grades requests: Grade 1 is an immediate threat to life; Grade 2 is exceptionally urgent |
| **What the company also needs** | Its own **Article 6** lawful basis (commonly legitimate interests). For special category data, an **Article 9** condition (usually Art 9(2)(g) with DPA Sch 1 para 10, preventing or detecting unlawful acts). For criminal offence data, Article 10 | Nothing: compliance is a legal requirement |
| **If refused or unavailable** | Production order (PACE Sch 1) or another statutory power | n/a. Content needs a different power (see section 5) |
| **Risk for the officer** | Low. A refused request is just refused | Obtaining CD from an operator **without lawful authority** is an offence (s.11), if done knowingly or recklessly |

Sources: DPA 2018 Sch 2 para 2; ICO, *Sharing personal data with law enforcement authorities*; IPA 2016 ss.11, 60A, 61, 61A, 86(2A); Communications Data Code of Practice (June 2025).

---

## 2. What counts as communications data: findings that change the training

### 2.1 The test is "a telecoms operator *in respect of the service*", and online forms count

- The Code lists **online marketplaces, booking services and other online platforms** among possible telecommunications operators, and says the list is not exhaustive.
- **Hire-car example (Code, June 2025).** "When seeking to identify the driver of a hire car, the driver's name and address details inputted via an **online booking form will be CD and not content**." The reason given is that the hire company is providing the telecommunications "service" used to book, and the details were provided "for the purpose of initiating or maintaining access to the telecommunications system". The Code says a corporate booking may differ, because the person named may not be the driver.
- This sits under s.261(5A), **relevant subscriber data**: information for initiating or maintaining access to a telecoms service is entity data.
- **Online marketplace.** "Name and email address will be CD." But "payment details relating to purchase of goods etc. will not be CD", and the amount and method of payment for goods bought through the marketplace are "not CD".
- **Payment details** (bank, card number, account holder and address) "will not normally be CD unless payment details are required in order to access the service in the first place". A **billing address where payment is for the service itself** is CD.
- Even where a payment isn't CD, "the transaction or communication between the service provider and the customer can still generate CD by way of events and entity data (time, IP address, MAC address etc)".
- "Other data held by the provider about a customer which does not relate to the use of the service would not be communications data."

**Impact on the training**
- "Ride-hailing **trip history** = DPA" was wrong as a firm answer. Booking details entered through the app are likely CD (relevant subscriber data). The Notices Code also says data submitted in an online form "could be considered as providing the 'meaning' of a communication". The training now treats the itinerary as a **get SPoC advice** case, not DPA.
- The rule of thumb "online shop order and delivery address = DPA" was replaced. Goods purchased and the payment for goods are DPA. Registration name, email, logins and IP addresses are IPA.
- "Hotel guest register = DPA" now applies only to details taken **at reception**. Details typed into an online booking form follow the hire-car example.
- **DataPortal seed data.** The Brightwave Mobile catalogue bio says "Account and billing data can be requested under the DPA". For a mobile network, subscriber, account and billing details for the service are **entity data (CD)**. The DataPortal fixture should be corrected.

### 2.2 Connected vehicles

The Code treats a **VIN linked to a SIM**, the device identifiers, and **location derived from cell-site reference data via the vehicle's SIM** as CD. Providers of telecoms services to SIMs embedded in vehicles are within scope. Where the vehicle owner is a victim, "consent should be sought from the victim where appropriate". That is in addition to the authorisation, not instead of it. Location from GPS alone is not mentioned in the excerpts found **[verify]**.

### 2.3 Content boundary

- Content is anything that reveals the meaning of the communication (s.261(6)). Communications data can never include content.
- **Web browsing** (Code paras 2.77–2.85). The domain name is CD: it is needed for routing and indicates the kind of content, not specific items. The parts of a URL that locate specific content fall on the content side **[verify exact wording]**.
- Email subject lines are treated as content in the training. No excerpt confirmed this; check Code para 2.19 and s.261(6) **[verify]**.

### 2.4 Entity vs events data

- **Entity data** is about entities (people, groups, devices) or the links between them. It excludes individual events.
- **Events data** is about an event on a telecoms system: one or more persons or things engaging in a specific activity at a specific time. It is authorised at a higher threshold.
- Under s.60A, where data is wholly or partly events data, the crime purpose must be **serious crime**. Otherwise it is preventing or detecting crime or preventing disorder.
- **Serious crime** (s.86(2A)) includes offences that an adult (18+, or 21+ in Scotland and Northern Ireland) could be imprisoned for **12 months or more**, offences by a body corporate, and some listed offences. In force since 5 February 2019.

### 2.5 Internet connection records (s.62)

ICRs have extra conditions. The 2024 Amendment Act (s.15, in force **14 October 2024**) added Condition D, a "target discovery" condition about identifying which persons or apparatus used specified internet services in a specified period, which is limited to certain authorities **[verify which]**. The training says only that ICRs need SPoC advice and meet the s.62 conditions.

---

## 3. Section 11: the offence and "lawful authority" since October 2024

- **The offence.** A relevant person in a relevant public authority who **knowingly or recklessly** obtains communications data from a telecommunications or postal operator **without lawful authority** commits an offence.
- **IPA (Amendment) Act 2024, s.12** (in force **14 October 2024**) inserted **s.11(3A)**, a non-exhaustive list of examples of lawful authority:
  1. obtaining that is lawful under **s.81(1)** (for example a Part 3 authorisation);
  2. obtaining in the exercise of a **statutory power** of a public authority;
  3. an operator **lawfully providing** the data otherwise than under such a power;
  4. a **court order** or other judicial authorisation;
  5. data **already published** (made available to the public or a section of it).

  It also covers emergency-services calls (s.11(3B) defines "emergency services") **[verify the exact limb]**.
- **Government position in debate.** The clause "does not create new routes to obtain communications data outside the IPA". For criminal investigations, Part 3 authorisations should still be sought.

**Impact on the training.** The earlier wording, "getting CD from an operator without lawful authority is always an offence, whatever the company or the account holder says", was too absolute. The training now says:
- Don't ask a telecoms operator for communications data with a DPA request. Apply under Part 3 through your SPoC.
- Since October 2024, s.11 recognises some other forms of lawful authority, such as published data or an operator lawfully volunteering data. These are not a way round Part 3 for an investigation, and only your SPoC or legal adviser should decide whether one applies.

**Open question for legal.** If an officer sends a Schedule 2 request and a company that turns out to be a telecoms operator discloses CD, could that be argued to fall under (3A)(c) "lawfully provides"? The training should continue to teach that it must not be relied on, but legal should confirm the position the force wants officers to understand.

---

## 4. The DPA side in more detail

- **Text.** Sch 2 para 2(1): the listed GDPR provisions do not apply to personal data processed for (a) the prevention or detection of crime, (b) the apprehension or prosecution of offenders, or (c) the assessment or collection of a tax or duty, *to the extent that applying them would be likely to prejudice* any of those matters. Para 2(2)–(3) extend this to a controller disclosing to another controller for those purposes **[verify exact wording]**.
- **Permissive, case by case.** The ICO says the controller "doesn't have to make the disclosure", and the exemption must be considered case by case, not as a blanket rule.
- **The controller still needs a lawful basis.** It needs an Article 6 basis, commonly legitimate interests. Where a legal duty or court order applies, legal obligation fits. Compulsory routes (warrants, orders) must be complied with; otherwise sharing is discretionary.
- **Special category data** needs Art 9(2)(g) and DPA Sch 1 para 10 (preventing or detecting unlawful acts). **Criminal offence data** needs an Article 10 condition, and para 10 is likely to provide one.
- **Police processing** of what they receive falls under **DPA Part 3** (law enforcement processing by competent authorities). The ICO notes that police would not normally rely on the Sch 2 para 2 exemption for their own processing. It is the *company's* exemption.
- **Threat to life, no crime.** Schedule 2 para 2 doesn't cover this. The company can consider UK GDPR **Article 6(1)(d), vital interests**.
- The Data (Use and Access) Act 2025 amended parts of the framework, including Article 10. Check current ICO guidance **[verify]**.

---

## 5. Content and other routes

- Content can never be obtained by a Part 3 authorisation.
- **UK-held stored content.** A production order under **PACE Sch 1** for excluded or special procedure material (a judge applies the access conditions), or another statutory power. Electronic material must be produced "in a form in which it is visible and legible".
- **US providers.** The **UK–US Data Access Agreement** (in force 28 February 2020) works through the **Crime (Overseas Production Orders) Act 2019**. UK courts can make overseas production orders against US-based providers for "covered data", including content, for **serious crime**. The default compliance period is 7 days. IPCO oversees it.
- **Interception in the course of transmission** requires a warrant under IPA Part 2. It is not a routine investigative tool.

---

## 6. Changes made to DataPortal Training as a result

1. **Tree.** The operator question and the "relates to the service" question now explain the online-form and registration rule, and the goods-and-payments exception.
2. **IPA outcomes.** The s.11 wording now reflects s.11(3A). Each IPA outcome also mentions the DSO urgent route and that the DSO must consult the SPoC.
3. **DPA outcome.** It now says the company needs its own Article 6 basis, and an Article 9 condition for special category data.
4. **Content outcome.** It now names OPOs and the UK–US agreement for US providers.
5. **Scenarios.**
   - "Ride-hailing trip history" is now a **get SPoC advice** scenario.
   - "Hotel" now separates reception check-in records (DPA) from online booking and Wi-Fi data (IPA).
   - The set grew to 40, with new scenarios built around the findings above: online booking forms, marketplace registration vs purchases, online banking logins vs statements, connected cars, and payment details.
6. **Rules of thumb** were rewritten to match.

## 7. Open questions for SPoC lead / legal sign-off

1. **s.11(3A)(c), operator lawfully provides.** What should officers be told? See section 3.
2. **Booking-form data.** How far does the hire-car principle extend, for example to gym sign-ups or hotel bookings made online? Does the force treat all online registration details as relevant subscriber data?
3. **Ride-hailing itinerary** (pick-up and drop-off entered in the app): CD, content, or business data?
4. **Connected-vehicle GPS location** not derived from cell site.
5. **Email subject lines and URL paths:** confirm the content classification in Code paras 2.19 and 2.77–2.85.
6. **IPA purposes for missing persons with no crime:** confirm the s.60A purpose relied on, and the urgent DSO route.
7. **DataPortal fixture:** correct the Brightwave "account and billing data under the DPA" text.

## Sources

**Primary**
- Investigatory Powers Act 2016: [s.11](https://www.legislation.gov.uk/ukpga/2016/25/section/11/data.htm), [s.60A](https://www.legislation.gov.uk/ukpga/2016/25/section/60A/data.html), [s.61](https://www.legislation.gov.uk/ukpga/2016/25/section/61/data.htm), [s.61A](https://legislation.gov.uk/ukpga/2016/25/section/61A), [s.62](https://www.legislation.gov.uk/ukpga/2016/25/section/62), [s.86](https://www.legislation.gov.uk/ukpga/2016/25/section/86), [s.261](https://www.legislation.gov.uk/ukpga/2016/25/section/261/enacted/data.htm), [Part 3](https://www.legislation.gov.uk/ukpga/2016/25/part/3)
- Investigatory Powers (Amendment) Act 2024: [s.12](https://www.legislation.gov.uk/ukpga/2024/9/section/12), [s.15](https://www.legislation.gov.uk/ukpga/2024/9/section/15/enacted), [explanatory notes](https://www.legislation.gov.uk/ukpga/2024/9/notes/division/5/index.htm)
- [Data Retention and Acquisition Regulations 2018 (SI 2018/1123)](https://www.legislation.gov.uk/uksi/2018/1123/made/data.pdf)
- [Data Protection Act 2018, Sch 2 para 2](https://www.legislation.gov.uk/ukpga/2018/12/schedule/2/paragraph/2/enacted?view=plain)
- [PACE 1984, Schedule 1](https://www.legislation.gov.uk/ukpga/1984/60/schedule/1)

**Home Office**
- [Communications Data Code of Practice, June 2025 (PDF)](https://assets.publishing.service.gov.uk/media/68419a3d58bd5a53d0211cf7/Communications_Data_Code_of_Practice_-_June_2025.pdf)
- [Communications data code of practice (accessible)](https://www.gov.uk/government/publications/communications-data-code-of-practice/communications-data-code-of-practice-accessible--2)
- [Additional guidance: definition of communications data](https://www.gov.uk/government/publications/communications-data-code-of-practice/additional-guidance-to-the-communications-data-codes-of-practice-definition-of-communications-data-accessible)
- [Communications Data Code of Practice, November 2018](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/757850/Communications_Data_Code_of_Practice.pdf)
- [Notices Regime Code of Practice, June 2025](https://assets.publishing.service.gov.uk/media/6842f5040392ed9b784c0134/Notices_Regime_Code_of_Practice_-_June_2025.pdf)
- [IPA (Amendment) Act 2024 consultation response](https://www.gov.uk/government/consultations/investigatory-powers-amendment-act-2024-codes-of-practice-and-notices-regulations/outcome/investigatory-powers-amendment-act-2024-response-to-consultation-accessible)
- [UK–US Data Access Agreement factsheet](https://gov.uk/government/publications/uk-us-data-access-agreement-factsheet/policy-factsheet-on-the-uk-us-data-access-agreement)

**ICO**
- [Sharing personal data with law enforcement authorities](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/sharing-personal-data-with-law-enforcement-authorities/)
- [Law enforcement processing: Part 3 DPA 2018](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/data-sharing-a-code-of-practice/law-enforcement-processing/)
- [Training module 10: exemptions](https://ico.org.uk/media/for-organisations/training/4022208/module-10-exemptions-part-1.pdf)

**Secondary**
- [Parliamentary debate, IPA (Amendment) Bill Commons committee, 7 March 2024](https://www.parallelparliament.co.uk/debate/2024-03-07/commons/public-bill-committees/investigatory-powers-amendment-bill-lords-second-sitting)
- [decoded.legal: what the IPA (Amendment) Act 2024 means for operators](https://decoded.legal/blog/2024/10/what-the-investigatory-powers-amendment-act-2024-means-for-uk-telecommunications-operators/)
- [Cooley: US–UK Data Access Agreement](https://www.cooley.com/news/insight/2022/2022-09-27-us-uk-data-access-agreement-top-five-things-to-know)
