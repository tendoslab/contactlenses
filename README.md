# CL Orals Lab

A practice site for the contact lens oral exam. It runs past oral cases the way the examiner runs them, one patient and one spectacle Rx at a time, and backs them up with a topic question bank, a vertex/LARS calculator and an Australian lens parameter guide.

Open `index.html` in a browser. There is no build step and no server needed. Progress (your last result on every question: right, partly right or wrong, the questions you've starred, and your flashcard schedule) is saved in your browser's local storage.

## What's in it

| Page | What it does |
|---|---|
| **Oral simulator** | 76 cases, including 8 *predicted* cases (see below): 50 rebuilt from the 2019, 2022, 2023, 2025 and 2026 orals (8 from 2019, from the examiner question lists in the 5th-year orals doc: Michael, Judy, Lily, Eric; 8 from 2023, one per Rx or theme Lily reused across about 40 sessions: a low myope who swims, a -5 DC soft-vs-RGP grilling, two presbyope Rxs (multifocals and dominance; care systems and EW), a high-plus SiHy day, and three high-cyl Rxs with rotation by clock hour, DD-for-swimming compromises, RGP torics and microcysts; 13 from 2026: Monday and Tuesday with Lily, one case per spectacle Rx she used, plus 5 from Wednesday and Thursday, one per theme: RGP vs soft, modulus and hypoxia, first-time wearer DD vs monthly, a high-cyl swimmer, and extended wear), 10 from the undated "CL ORALS QUESTIONS" doc (one per theme: a low myope with cyl, swimming, care systems, RGP vs soft for high cyl, RGP materials, RGP toric designs and a bitoric, a presbyope with high cyl, extended wear, hypoxia and red eyes after sleeping in lenses, and soft materials and fit), 5 aftercare/complication cases from the orals study doc and slide notes, 2 cases built on the scripts in the practice doc, and a slide round from the slide exam notes. *Full cases* mode runs each case in exam order (history → convert Rx → pick one lens → justify → fit → complications → lifestyle twist → care → plan B). *Topic drill* mode mixes single questions from one or more topics. Pools: All / Not tried / Needs work (wrong or partly right last time) / Got right / ★ Starred. Tap ☆ on any question (while answering, on the feedback screen, in the end-of-session list or in the question bank) to star it to revisit; **Drill starred** in the progress panel runs just those. Stars are kept when you clear progress. A **Your progress** panel shows right / partly right / wrong / not tried for each topic, weakest first, with a one-tap redo; the end of each session groups your answers into Wrong, Partly right and Right with model answers, and a button redoes the ones that need work. Sources are tick boxes: any mix of 2026, 2025, 2023, 2022, 2019, Orals undated (real examiner questions with no year: Lily's commonly-asked list, Narelle's list and the CL ORALS QUESTIONS doc), notes/practice doc/slides (study docs, practice doc, slide notes, past-paper booklet) and Predicted, with All and None. When a question is drilled on its own (topic drill, Clear Eye), the record shows the patient, spectacle Rx, findings and, for questions after the conversion step, the CL Rx worked out earlier in the case. |
| **Clear Eye** | A game that draws your progress as a living eye under the slit lamp: each of the 12 topics is one clock hour of the cornea. Questions you haven't tried show as haze, wrong or partly right answers as red conjunctival vessels and fluorescein staining (one dot per wrong answer), and a topic with mistakes left alone for 2+ days grows new vessels. Each sector gets an Efron-style grade (0 Normal to 4 Severe). A dashed blue outline marks the sector you have selected; a lime outline pulses on the sector you just treated, then fades. The eye follows your pointer, blinks, and heals as you play. **Today's prescription** picks your three worst sectors; **Treat** runs 6 questions on one topic, weakest first, and you lock in each answer as Sure / Unsure / Guessing (keys: 1–9 pick, S/U/G lock in, Enter next). XP with combo multipliers, bonuses for being sure and right and for healing a past mistake, clinician levels, 0–3 stars a round, a daily streak and 12 badges; sound can be muted. Sub-tabs: **Eye**, **Mirror** (how sure you feel about each topic vs how you score, blind spots and hidden strengths, how often you're right when you're sure, sure-but-wrong questions still unfixed), **Badges** and **Progress** (daily health chart and grading chart). Uses the same right / partly right / wrong marks as the simulator and bank. |
| **Question bank** | All 534 case questions plus 93 theory questions from the past-paper booklet, practice doc, CL orals study doc, slide exam notes, Lily's commonly-asked list, the undated CL ORALS QUESTIONS doc and the 2019/2022/2023/2025/2026 orals notes, filterable by topic and by source (e.g. only the 2023 orals, or only the undated orals), searchable, with model answers. Mark each one Right / Partly right / Wrong (simulator and Ocumon answers are marked for you), star the ones to revisit, and filter by result or ★ Starred. |
| **Study notes** | The whole oral on one page, written to be said out loud: how Lily examines, **soft vs RGP vs extended wear** (comparison table plus spoken answers for every "advantages / disadvantages" question), **care systems and solutions** (every product's actives and soak time, how to choose, how to teach each routine, Acanthamoeba), lens numbers, Rx conversion, fit and LARS, complications grouped the way she asks, extended wear, water/sport/travel, RGPs, history and presbyopia. Weak-spot sections are flagged and come first; each section links to its flashcard deck. |
| **Flashcards** | Anki-style spaced repetition over 166 cards in 11 decks, plus the Fact check list as a deck and any cards you write yourself. Again / Hard / Good / Easy with learning steps (1 min, 10 min), graduating intervals and ease (SM-2, Anki defaults). Set your exam date and no interval runs past the day before it; weak-spot decks (solutions, soft vs RGP vs EW, extended wear) feed new cards first. No daily cap on new cards unless you turn one on (then a suggested new-cards-a-day to finish before the exam is offered). Shows cards due, a review forecast and per-deck progress. Mark any card **lower priority** (while studying, key L, or in Browse) and it comes back less often: review gaps 1.6× longer (still capped by the exam date), introduced after other new cards, left to the end when cramming. Turn on **Shuffle** to get new cards and due reviews in a random order across all selected decks, mixing topics instead of going deck by deck. **Cram** runs through missed cards without touching the schedule. Keys: Space to flip, 1–4 to grade, L to toggle lower priority. |
| **Rx lab** | Calculator (both meridians, any BVD, nasal-torque axis rounding, spherical-equivalent compromise), a random-Rx conversion drill, a LARS helper, and a step-by-step guide to vertexing and converting a spectacle Rx (worked example, 12 mm quick-reference table, common slips). Values typed here and in the lens finder are remembered across tabs and reloads. |
| **Lens guide** | Two halves. **Soft lenses**: parameters for the lenses that come up in the orals, a "will it fit?" checker for a CL Rx, toric stabilisation designs with front-view and thickness diagrams (prism ballast, peri-ballast, 8|4 ballast, blink stabilisation, double slab-off, truncation) plus a LARS rotation diagram, and soft care systems. **Rigid lenses (RGP)**: a starting-lens calculator (Ks + spectacle Rx → design, BOZR, tear lens, BVP), a "which design for which astigmatism?" table (corneal vs refractive cyl), design cards with a cross-section diagram of each (spherical, toric, bitoric, KC, scleral, Ortho-K, hybrid), a fitting reference with fluorescein patterns, RGP materials and RGP care. |
| **Ocumon** | A catch-the-creature study mode, ported from the companion Thera Orals site (inspired by the Anki add-on Ankimon). Pick a starter partner (Torikitty, Hopsheen or Blinkster), then catch the 29 wild contact lens conditions in the Ocudex, from Torquerot (rotated torics) to Sealion (SEAL). A **fight** is one whole oral case that matches the creature, played start to finish: right answers hit it, misses let it hit back, and the catch is decided at the end (80% of the case right for a Lv 10, 85% for Lv 25, 90% for Lv 40). Select-all questions become "which one is right / isn't?", matching asks one row at a time, Rx conversions use the Rx grid, and open questions are a special move (say it, reveal, mark yourself). Rarity follows the exam: **common** creatures match 3+ cases from the 2019, 2022, 2023, 2025 and 2026 orals, **uncommon** 1–2, **rare** only undated orals, the notes, practice doc and slides, and commons turn up most. Fixing a missed question is a critical hit (double XP); each partner has favourite topics (×1.25 XP). Every 2 team points another of the 24 partners joins; fainted partners rest until the next day; XP slows after 400 a day. Fight answers are marked right / partly right / wrong, the same as in the simulator. |
| **Fact check** | Claims in the student notes that were wrong or out of date, with the correction and sources. |

## Predicted cases

Tick **Predicted** in the simulator's sources. They're practice, not leaks; they don't count towards the 2026 filter or Ocumon rarity.

**Built from the whole 2026 week** (`js/cases-predicted-26.js`, source "Predicted · 2026 patterns"). Five cases that copy how Lily examined in 2026, an Rx with an axis that isn't made, LARS by clock hour, a named product and then its numbers, "why?" and "anything else?", but push harder and into the topics 2026 only brushed:

- **Oblique toric physio**: nasal-torque rounding, one clock hour = 30°, residual cyl from a rotated toric (2C·sin θ), why a toric's Dk/t is lower than the sphere's, hand sanitiser, sterile infiltrate vs CLPU vs MK vs Acanthamoeba, and what to do in the hour after you diagnose MK.
- **First multifocal at 47**: SE for a multifocal, sensory vs sighting dominance, simultaneous vision and pupil size, assessing binocularly with handheld lenses, distance-blur fixes, night halos, perimenopausal dryness.
- **Keratoconus soccer player**: why specs fail, slit-lamp signs, three-point touch, when to go scleral, assessing a scleral fit, midday fogging, oxygen under sclerals, cross-linking.
- **Rapid-fire numbers**: Holden–Mertz and Harvitt–Bonanno, Dk vs water in hydrogel and SiHy, FDA groups, tear exchange per blink, pervaporation staining, the no-rub history, AOSEPT Plus neutralisation, case hygiene.
- **High myope in RGPs**: corneal vs refractive cyl, SAM-FAP and BOZR in mm, spectacle minification, lid attachment and lenticulars, night flare, fluorosilicone acrylate components, why soft MPS and RGP solutions don't swap.

**Written on the Tuesday night of 2026** (`js/cases-predicted.js`, source "Predicted · Mon/Tue 2026 patterns"). Three guesses for Wednesday and Thursday built on Lily reusing each Rx with the signs flipped: Monday's Rx flipped to plus with a presbyopia twist, a shift worker who wants extended wear, and an RGP-day bitoric case. The RGP and EW ones were on topic; the flipped-Rx presbyopia one wasn't. The real Wednesday and Thursday cases are under the 2026 filter.

## Topics

Every question is tagged with one of these topics:

History & patient selection · Rx conversion & optics · Lens selection & modality · Materials, Dk & modulus · Fit assessment & toric stability · Rigid lenses (RGP) · Presbyopia · Extended wear · Water, sport & travel · Care systems · Complications · Ortho-K & specialty

Case categories add **Aftercare & complications** (tight lens, SEAL, SLK, red eye after EW, RGP 3 & 9 staining, slide questions).

On phones the nav is a single row you swipe sideways (the current tab scrolls into view) and the page banners are shorter, so the first screen shows the page instead of the header.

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
js/cases-2023.js      cases from the 2023 orals (Rxs and questions from "2023 CL Orals Qs.pdf", answers checked against "Contact-Lens-Orals (1).docx.pdf")
js/cases-2022.js      cases from the 2022 orals
js/cases-undated.js   cases from "CL orals/CL ORALS QUESTIONS.pdf", an undated list of oral questions with a student's answers (its questions follow the 2023 list; errors corrected and on the Fact check page)
js/cases-notes.js     cases from the 2019 orals ("5th-Year-CL-Orals.pdf" examiner question lists) and aftercare notes
js/cases-practice.js  cases from the practice doc scripts and a slide round from the slide exam notes
js/cases-predicted.js predicted cases written mid-week in 2026 (not real exam questions; see the comment at the top)
js/cases-predicted-26.js predicted cases built from the whole 2026 week (not real exam questions)
CL orals/             the source past papers, orals notes and study documents
2026 Orals questions_answers.pdf   this year's orals notes (source for js/cases-2026.js)
js/rgp-figs.js        cross-section diagrams for the rigid lens design cards
js/soft-figs.js       front-view and thickness diagrams for the soft toric stabilisation designs
js/data-ocumon.js     Ocumon partners and wild creatures (check with tools/check-ocumon.js)
img/sprites/          partner pixel sprites (Little Animals Pack, BDragon1727's Cute Pixel Characters, GrafxKid's Sprite Packs: CC0)
tools/check-ocumon.js checks every creature matches at least one case, and prints its rarity
js/app.js             simulator, question bank, Rx lab, lens guide, fact check, Ocumon
js/eye.js             Clear Eye tab: the progress eye, treatment rounds and the confidence mirror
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
