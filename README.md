# CL Orals Lab

A practice site for the contact lens oral exam. It runs past oral cases the way the examiner runs them, one patient and one spectacle Rx at a time, and backs them up with a topic question bank, a vertex/LARS calculator and an Australian lens parameter guide.

Open `index.html` in a browser. There is no build step and no server needed. Progress (your last result on every question: right, partly right or wrong, the questions you've starred, and your flashcard schedule) is saved in your browser's local storage.

## What's in it

| Page | What it does |
|---|---|
| **Oral simulator** | 53 cases, including 3 *predicted* cases written before Wednesday and Thursday of the 2026 week (see below): 34 rebuilt from the 2022, 2025 and 2026 orals (13 from 2026: Monday and Tuesday with Lily, one case per spectacle Rx she used, plus 5 from Wednesday and Thursday, one per theme: RGP vs soft, modulus and hypoxia, first-time wearer DD vs monthly, a high-cyl swimmer, and extended wear), 8 from the 5th-year examiner question lists (Michael, Judy, Lily, Eric), 5 aftercare/complication cases from the orals study doc and slide notes, 2 cases built on the scripts in the practice doc, and a slide round from the slide exam notes. *Full cases* mode runs each case in exam order (history → convert Rx → pick one lens → justify → fit → complications → lifestyle twist → care → plan B). *Topic drill* mode mixes single questions from one or more topics. Pools: All / Not tried / Needs work (wrong or partly right last time) / Got right / ★ Starred. Tap ☆ on any question (while answering, on the feedback screen, in the end-of-session list or in the question bank) to star it to revisit; **Drill starred** in the progress panel runs just those. Stars are kept when you clear progress. A **Your progress** panel shows right / partly right / wrong / not tried for each topic, weakest first, with a one-tap redo; the end of each session groups your answers into Wrong, Partly right and Right with model answers, and a button redoes the ones that need work. Source filter: 2026, 2025, 2022, notes, practice doc & slides, or Predicted. |
| **Question bank** | All 356 case questions plus 93 theory questions from the past-paper booklet, practice doc, CL orals study doc, slide exam notes, Lily's commonly-asked list and the 2022/2025/2026 orals notes, filterable by topic, searchable, with model answers. Mark each one Right / Partly right / Wrong (simulator and Ocumon answers are marked for you), star the ones to revisit, and filter by result or ★ Starred. |
| **Study notes** | The whole oral on one page, written to be said out loud: how Lily examines, **soft vs RGP vs extended wear** (comparison table plus spoken answers for every "advantages / disadvantages" question), **care systems and solutions** (every product's actives and soak time, how to choose, how to teach each routine, Acanthamoeba), lens numbers, Rx conversion, fit and LARS, complications grouped the way she asks, extended wear, water/sport/travel, RGPs, history and presbyopia. Weak-spot sections are flagged and come first; each section links to its flashcard deck. |
| **Flashcards** | Anki-style spaced repetition over 139 cards in 11 decks, plus the Fact check list as a deck and any cards you write yourself. Again / Hard / Good / Easy with learning steps (1 min, 10 min), graduating intervals and ease (SM-2, Anki defaults). Set your exam date and no interval runs past the day before it; weak-spot decks (solutions, soft vs RGP vs EW, extended wear) feed new cards first. No daily cap on new cards unless you turn one on (then a suggested new-cards-a-day to finish before the exam is offered). Shows cards due, a review forecast and per-deck progress. **Cram** runs through missed cards without touching the schedule. Keys: Space to flip, 1–4 to grade. |
| **Rx lab** | Calculator (both meridians, any BVD, nasal-torque axis rounding, spherical-equivalent compromise), a random-Rx conversion drill, a LARS helper, and a step-by-step guide to vertexing and converting a spectacle Rx (worked example, 12 mm quick-reference table, common slips). Values typed here and in the lens finder are remembered across tabs and reloads. |
| **Lens guide** | Two halves. **Soft lenses**: parameters for the lenses that come up in the orals, a "will it fit?" checker for a CL Rx, toric stabilisation designs with front-view and thickness diagrams (prism ballast, peri-ballast, 8|4 ballast, blink stabilisation, double slab-off, truncation) plus a LARS rotation diagram, and soft care systems. **Rigid lenses (RGP)**: a starting-lens calculator (Ks + spectacle Rx → design, BOZR, tear lens, BVP), a "which design for which astigmatism?" table (corneal vs refractive cyl), design cards with a cross-section diagram of each (spherical, toric, bitoric, KC, scleral, Ortho-K, hybrid), a fitting reference with fluorescein patterns, RGP materials and RGP care. |
| **Ocumon** | A catch-the-creature study mode, ported from the companion Thera Orals site (inspired by the Anki add-on Ankimon). Pick a starter partner (Torikitty, Hopsheen or Blinkster), then catch the 29 wild contact lens conditions in the Ocudex, from Torquerot (rotated torics) to Sealion (SEAL). A **fight** is one whole oral case that matches the creature, played start to finish: right answers hit it, misses let it hit back, and the catch is decided at the end (80% of the case right for a Lv 10, 85% for Lv 25, 90% for Lv 40). Select-all questions become "which one is right / isn't?", matching asks one row at a time, Rx conversions use the Rx grid, and open questions are a special move (say it, reveal, mark yourself). Rarity follows the exam: **common** creatures match 3+ cases from the 2022, 2025 and 2026 orals, **uncommon** 1–2, **rare** only the notes, practice doc and slides, and commons turn up most. Fixing a missed question is a critical hit (double XP); each partner has favourite topics (×1.25 XP). Every 2 team points another of the 24 partners joins; fainted partners rest until the next day; XP slows after 400 a day. Fight answers are marked right / partly right / wrong, the same as in the simulator. |
| **Fact check** | Claims in the student notes that were wrong or out of date, with the correction and sources. |

## Predicted cases

Lily reused each spectacle Rx with the signs flipped (Monday +5.00/−2.00 x145 → −5.00/−2.00 x145; Tuesday +6.00/−1.00 x120 → −6.00/−1.00 x120), and Tuesday brought in RGPs. The **Predicted (Wed/Thu)** filter has three guesses built on that: Monday morning's Rx flipped to plus with a presbyopia twist, Monday 5pm's Rx flipped to plus with a shift worker who wants extended wear, and an RGP-day bitoric case. They're practice, not leaks; they don't count towards the 2026 filter or Ocumon rarity.

**How they held up.** Wednesday had no spectacle Rx at all: the morning was RGP vs soft (advantages, materials, 3 & 9 staining, Boston care) and the afternoon was a first-time wearer, daily vs monthly (is hypoxia worse in monthlies? no, if the Dk/t is the same), modulus and SEAL, and a keratoconic soccer player. Thursday morning was a swimmer with R −3.00/−4.00 x90, L −4.00/−3.00 x90 (MyDay toric with the cyl cut to −2.25, LARS at 5 o'clock, why torics rotate), and Thursday afternoon was all extended wear (Air Optix Night & Day, CLARE/CLPU/CLPC, review schedules, a tight lens, specular reflection). So the RGP and EW predictions were on topic, the flipped-Rx presbyopia one wasn't. The real Wednesday and Thursday cases are now under the 2026 filter.

## Topics

Every question is tagged with one of these topics:

History & patient selection · Rx conversion & optics · Lens selection & modality · Materials, Dk & modulus · Fit assessment & toric stability · Rigid lenses (RGP) · Presbyopia · Extended wear · Water, sport & travel · Care systems · Complications · Ortho-K & specialty

Case categories add **Aftercare & complications** (tight lens, SEAL, SLK, red eye after EW, RGP 3 & 9 staining, slide questions).

## Files

```
index.html            page shell and navigation
img/                  favicon (SVG + PNG fallbacks) and Apple touch icon
css/styles.css        all styling (light and dark theme tokens at the top)
js/data-lenses.js     lens parameters, solutions, RGP materials/designs/fitting rules, fact-check list, sources
js/data-theory.js     past-paper theory questions
js/data-notes.js      study notes (one entry per section, each tied to a flashcard deck)
js/data-cards.js      flashcards; ids are saved with your review history, so never rename one
js/cases-2026.js      cases from the 2026 orals (Monday to Thursday)
js/cases-2025.js      cases from the 2025 orals
js/cases-2022.js      cases from the 2022 orals
js/cases-notes.js     cases from the examiner question lists and aftercare notes
js/cases-practice.js  cases from the practice doc scripts and a slide round from the slide exam notes
js/cases-predicted.js predicted Wednesday/Thursday 2026 cases (not real exam questions; see the comment at the top)
CL orals/             the source past papers, orals notes and study documents
2026 Orals questions_answers.pdf   this year's orals notes (source for js/cases-2026.js)
js/rgp-figs.js        cross-section diagrams for the rigid lens design cards
js/soft-figs.js       front-view and thickness diagrams for the soft toric stabilisation designs
js/data-ocumon.js     Ocumon partners and wild creatures (check with tools/check-ocumon.js)
img/sprites/          partner pixel sprites (Little Animals Pack, BDragon1727's Cute Pixel Characters, GrafxKid's Sprite Packs: CC0)
tools/check-ocumon.js checks every creature matches at least one case, and prints its rarity
js/app.js             simulator, question bank, Rx lab, lens guide, fact check, Ocumon
```

## Adding a case

Copy any case object in `js/cases-2025.js` and edit it. Each step needs `phase`, `topic` (one of the topic ids in `app.js`), `type`, `q`, `good`, `bad` and `model`. Step types:

- `mcq`: `options` and `answer` (index of the best option)
- `multi`: `options` and `answers` (all correct indices) for "what else?" questions

For `mcq` and `multi`, add `why: { <index>: 'one line on why this option is wrong' }` for every wrong option. The notes show under each option in the simulator feedback and as "Why the other options are wrong" in the question bank.
- `rx`: `accept: { R: { sph: [...], cyl: [...], axis: [...] }, L: {...} }`; optional `from` if the step works from a different spectacle Rx (e.g. a monovision near Rx)
- `match`: `rows: [{ label, options, answer }]`
- `open`: say the answer aloud, reveal the model answer, mark yourself

Optional case fields: `findings` (Ks, slit-lamp findings, current lens) shows under the Rx; `spec: {}` for aftercare cases with no Rx. In an `rx` step, `cyl: [0], axis: []` expects a DS answer (axis left blank).

The examiner's name in the feedback is set by `EXAMINER` at the top of `js/app.js`.

## How the answers were checked

- Every Rx conversion was recalculated with F / (1 − dF) at 12 mm on both principal meridians, then rounded to powers that are actually made.
- Lens choices were checked against the ranges in `js/data-lenses.js`. Ranges marked **confirm** come from the manufacturers' global pages or Australian retailer notices rather than an Australian product page, so check them against the current Australian fitting guide.
- Student answers that were wrong (for example "pool water has higher tonicity", "Menicare Plus for Biofinity", "Biofinity is approved for 29 nights", "Biofinity XR comes in −3.50 DC", "adding the near add to the vertexed CL Rx") are corrected in the model answers and listed on the Fact check page.
