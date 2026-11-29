# DataPortal Training

An installable, offline-capable training app (PWA) for investigators. It teaches the decision at the heart of [DataPortal](https://github.com/CivilDigitalSolutions/DataPortal-):

| Route | When | Where |
|---|---|---|
| **DPA 2018 Schedule 2** | Personal data held by an organisation that isn't providing a communications service, or isn't about that service, needed for a crime or tax purpose you can justify | A Schedule 2 request in DataPortal |
| **IPA 2016 communications data** | Entity or events data held by a telecoms or postal operator about its service | Your force's IPA platform (Optica, Cycomms, Charter) through your SPoC |

It also teaches the cases that are **neither**: content, material the person gives you, threat to life with no crime suspected, civil matters, and requests that fail the necessity and proportionality test.

> **Content status: draft.** The decision tree and scenarios are training material, not legal advice. Before use, the force's communications data SPoC lead and legal / information management must review them. The research behind the content, with sources and open questions for reviewers, is in [docs/research.md](docs/research.md).

## What's in it

- **Cases.** 40 fictional cases at Foundation, Intermediate and Advanced level. Read the case, then **choose the route**: DPA request, IPA application, Neither, or Ask my SPoC. You're marked straight away, with a one-line reason. Two folds open on every result:
  - **How to work it out** shows the questions and the model answer.
  - **What to do next** shows the steps for that outcome.

  Many cases come in pairs that look alike but route differently, for example:
  - bank statements (DPA) vs online banking log-ins (IPA);
  - a hotel check-in card (DPA) vs hotel Wi-Fi logs (IPA);
  - marketplace purchases (DPA) vs who registered the seller account (IPA);
  - a taxi booked by phone (DPA) vs a hire car booked online (IPA, the Code of Practice's own example).
- **Random loop.** All cases in a random order, optionally by level. Each comes up once per round, then it reshuffles and never starts a round with the case just done. A reload resumes where you left off.
- **Guide me.** Walks the same tree for a live enquiry, then gives a decision log the officer can copy into case notes. Nothing is saved.
- **Progress.** Each officer's results are kept in their browser on that device only, and can be printed.
- **Reference.** The questions in order, DPA vs IPA rules of thumb, and key terms with statutory references.
- **PWA.** It can be installed on phones and desktops and works fully offline after the first visit. When a new version is deployed, it shows "Update now". Light and dark themes, keyboard and screen reader friendly, and a bottom tab bar on phones.

## Editing the training content

All content is plain data. You don't need to touch the UI to change it.

| File | What it holds |
|---|---|
| `src/content/tree.ts` | The questions, the options and where each one leads, and the outcomes (what to do, the DataPortal mapping and pitfalls) |
| `docs/research.md` | The legal research behind the content: DPA vs IPA comparison, sources, and open questions for sign-off |
| `src/content/scenarios.ts` | The 40 cases. `path` is the model answer: the option picked at each question from the top of the tree, for example `company telecoms no yes entity` |
| `src/content/glossary.ts` | Reference terms and rules of thumb |

`npm test` checks the content. It fails if:
- an option points nowhere,
- a node is unreachable,
- the tree loops,
- an outcome has no scenario, or
- a scenario's model answer doesn't reach its expected outcome, or
- there aren't exactly 40 scenarios (update the test if you add or remove some), or
- wording goes over the short caps in the "short wording" tests. The training is meant to be quick to get through.

Run it after every content change.

## Run it

Needs Node 22+.

```bash
npm install
npm run dev        # http://localhost:5173 (no service worker in dev)
npm test           # content and grading tests
npm run typecheck
npm run build      # static site in dist/, including the generated service worker
npm run preview    # serve dist/ to test install and offline
npm run icons      # re-render PNG icons from public/icons/icon.svg (uses the pre-installed Playwright)
```

## Deploying

**GitHub Pages (automatic).** Every push to `main` runs `.github/workflows/pages.yml`. It installs dependencies, typechecks, runs the content tests, builds, and publishes `dist/` to GitHub Pages. If the tests fail, nothing is published. You can also run it by hand from the Actions tab with **Run workflow**.

One-off setup: in the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.

The site is served at `https://<owner>.github.io/dataportal-training/`. Because the build uses relative paths and hash routing, it also works under a custom domain and needs no changes.

**Elsewhere.** `dist/` is a static site, so it can also be served from any HTTPS host or subfolder, for example a force intranet, or S3 + CloudFront in eu-west-2 alongside DataPortal. Service workers need HTTPS (or `localhost`).

The service worker (`sw/sw.template.js`) is generated at build time with every built file precached. Its cache name changes whenever the build changes, so officers who already have the app get a **Update now** prompt after each deploy.

## Privacy

There is no backend, no analytics and no network calls after load. Progress stays in the browser's local storage on that device. The Guide asks officers not to enter personal details.
