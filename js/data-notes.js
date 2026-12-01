/* Study notes: the whole oral on one page, written to be said out loud.
 * Built from the 2022, 2023, 2025 and 2026 orals, the examiner question lists, the practice doc, the theory booklet and
 * the corrections on the Fact check page. Lens numbers match js/data-lenses.js. Each section names the flashcard
 * deck (js/data-cards.js) that drills it. `weak: true` puts a section in the "weak spots" group at the top.
 */
const NOTES = [
  {
    id: 'exam', title: 'How the oral is run', deck: null,
    html: `
<p>Lily runs each candidate for ~15 minutes. In 2026 she either gave a spectacle Rx and worked through one patient (Monday, Tuesday, Thursday morning) or asked no Rx at all and drilled a theme (Wednesday: RGP vs soft, daily vs monthly; Thursday afternoon: extended wear).</p>
<ul>
<li><b>"What else?"</b> means your list is incomplete. Answer in <b>groups</b> so you can't run dry: e.g. complications → <i>infectious, inflammatory, hypoxic, mechanical, toxic/allergic</i>; advantages → <i>vision, health, convenience, cost, handling, lifestyle</i>.</li>
<li><b>Name one lens</b> and give its numbers: material, Dk/t, modulus, water, BC/dia, power range, modality. "A daily SiHy" isn't an answer; "MyDay: Dk/t 100, 0.4 MPa, 54%" is.</li>
<li><b>Give a reason for everything.</b> Every history question, every lens, every solution: say what it changes.</li>
<li><b>Don't pad with tangents.</b> Students who talked about extended wear unprompted got grilled on it for 10 minutes.</li>
<li><b>If you're unsure, reason aloud from first principles</b> (oxygen, mechanics, hygiene). When she says "are you sure?", reconsider: she was usually signalling a mistake (e.g. "SEAL in RGPs?").</li>
<li><b>Trick premises:</b> "Why would RGPs have more protein deposits?" (they don't); "Would monthlies cause more hypoxia?" (not if Dk/t and wear are the same). It's fine to disagree politely and explain.</li>
</ul>
<div class="note-say"><b>Answer template</b>: headline → reasons in groups → a named example with numbers → the caveat. "I'd choose a daily SiHy, MyDay. Health: no case or solution, fresh lens each day, fewer deposits and CLPC. Comfort: low modulus, 0.4 MPa. Convenience: no care routine. The exception is if the Rx isn't made or they need overnight wear."</div>`,
  },

  // ======================================================================== WEAK SPOT 1
  {
    id: 'compare', title: 'Soft vs RGP vs extended wear: advantages and disadvantages', deck: 'compare', weak: true,
    html: `
<p class="note-lead">This came up in almost every 2026 session. Learn the table, then learn the spoken answers below it. Always answer in groups: <b>vision · ocular health · comfort/adaptation · lifestyle · care · cost · who it suits</b>.</p>
<div class="tablewrap"><table class="t note-table">
<tr><th></th><th>Soft daily disposable</th><th>Soft reusable (2-week / monthly)</th><th>RGP (corneal)</th><th>Extended wear (overnight)</th></tr>
<tr><th>Vision</th><td>Good; drapes, so copies corneal cyl/irregularity; toric needed for cyl</td><td>Same as DD; widest toric ranges (Biofinity XR to −5.75 DC)</td><td><b>Best</b>: tear lens neutralises corneal cyl and irregularity; stable power</td><td>Soft: as reusables, but Night &amp; Day is sphere only</td></tr>
<tr><th>Oxygen</th><td>SiHy DD good (MyDay 100); hydrogel DD low (Biotrue 42)</td><td>SiHy high (Biofinity 160)</td><td>High-Dk material, smaller lens, <b>tear exchange 10–20% per blink</b> (soft ~1%)</td><td><b>Worst case</b>: closed eye ~8% O₂; needs Dk/t ~87–125+</td></tr>
<tr><th>Comfort</th><td><b>Immediate</b>; low modulus options</td><td>Immediate; can worsen late in cycle (deposits)</td><td><b>Poor at first</b>; 1–2 week build-up; FB sensation, lid awareness</td><td>Comfortable, but stiff EW lenses (1.4–1.5 MPa) more awareness</td></tr>
<tr><th>Health risks</th><td>Lowest: no case/solution, no deposits; least CLPC</td><td>Case contamination, deposits, CLPC, SICS, preservative reactions</td><td>3 &amp; 9 staining, VLK, warpage, abrasion, ptosis, dimple veil; <b>no SEAL</b>; low MK risk</td><td><b>Highest</b>: MK ×5 or more, CLARE, CLPU, hypoxia, CLPC</td></tr>
<tr><th>Deposits</th><td>None (fresh lens)</td><td>Protein (hydrogel), lipid (SiHy)</td><td>Fewest; surface only; easy to clean</td><td>Accumulate: no removal or cleaning</td></tr>
<tr><th>Lifestyle</th><td>Part-time, sport, travel, swimming (discard after)</td><td>Full-time wearers who show good hygiene</td><td>Bad for contact sport and dust (dislodge, debris under lens)</td><td>Shift workers, military, those who can't handle lenses daily</td></tr>
<tr><th>Care</th><td>None</td><td>MPS or H₂O₂ every night, case hygiene</td><td>RGP system (Boston Advance, Simplus, Menicare Plus) + protein remover</td><td>Minimal handling; lens replaced on schedule</td></tr>
<tr><th>Cost</th><td>Highest per day for full-time wear</td><td>Cheaper for full-time wear</td><td>Higher fitting cost; one lens lasts ~1 year</td><td>Monthly cost; more aftercare visits</td></tr>
<tr><th>Fitting</th><td>Quick, from trial stock</td><td>Quick, from trial stock</td><td>Longer: Ks, fluorescein, ordering, adaptation</td><td>Gradual build-up and close reviews</td></tr>
<tr><th>Best for</th><td><b>First-time wearers</b>, occasional wear, allergy, poor hygiene risk</td><td>Rx not in a DD, full-time + good hygiene</td><td>High/irregular corneal cyl, KC, post-graft, crisp vision, Ortho-K; motivated full-time wearers (not dry eye: worsens 3 &amp; 9)</td><td>Only when needed; never a first-time wearer</td></tr>
</table></div>

<h3>Say it like this</h3>
<div class="note-qa">
<p class="q">"Advantages of RGPs over soft lenses?"</p>
<p><b>Vision</b>: sharper and more stable, because the tear lens neutralises corneal astigmatism and masks irregularity. <b>Irregular corneas</b>: keratoconus, post-graft, post-refractive. <b>Ocular health</b>: high-Dk materials, a smaller lens that leaves the limbus uncovered, and much more tear exchange. <b>Deposits</b>: rigid polymers take up very little protein; easy to clean. <b>Durability and cost</b>: one lens lasts about a year. <b>Parameters</b>: almost any Rx can be made (high cyl, bitoric, high plus/minus). <b>Specialty</b>: Ortho-K and myopia control.</p>
<p class="q">"Disadvantages of RGPs?"</p>
<p><b>Comfort and adaptation</b>: foreign body sensation, 1–2 weeks to build up wear; not good for occasional wear. <b>Lifestyle</b>: dislodge in contact sport, dust and debris get under them (abrasion), windy or dusty jobs. <b>Complications</b>: 3 &amp; 9 staining → VLK, corneal warpage and spectacle blur, RGP-induced ptosis, lens binding, dimple veil. <b>Practical</b>: longer fitting time, higher initial cost, lenses can be lost or chipped, flare and glare if decentred, need their own care system.</p>
<p class="q">"Advantages of soft lenses?"</p>
<p>Immediate comfort; short adaptation; suit part-time wear; larger and more stable (sport, dust); fitted quickly from stock; easy replacement; dailies need no care system at all.</p>
<p class="q">"Disadvantages of soft lenses?"</p>
<p>Don't correct irregular astigmatism; vision less crisp and can fluctuate (dehydration, rotation of torics); limited toric ranges; deposits on reusables; less tear exchange; complications such as CLPC, SEAL (stiff SiHys), SICS, and more MK than RGPs; tear easily.</p>
<p class="q">"Advantages of dailies over monthlies?"</p>
<p><b>Health</b>: no case or solution to contaminate, no deposits, fewer CLPC and solution reactions, lower risk of severe MK. <b>Convenience</b>: no care routine, nothing to carry. <b>Lifestyle</b>: ideal for part-time wear, sport, travel, swimming (discard after). <b>Compliance</b>: nothing to get wrong. Good for allergy sufferers.</p>
<p class="q">"Advantages of monthlies over dailies?"</p>
<p><b>Parameters</b>: much wider ranges (Biofinity XR to ±20.00 and −5.75 DC, 5° axes). <b>Cost</b> for full-time wear. <b>Overnight wear</b> approvals (Biofinity 6 nights, Night &amp; Day 30 nights). <b>Higher Dk/t</b> SiHy options. Only for a patient who has shown good hygiene. (Lily didn't like cost as the <i>main</i> reason: lead with parameters and suitability.)</p>
<p class="q">"Why is extended wear generally not recommended?"</p>
<p><b>Infectious</b>: MK risk several times that of daily wear (5× or more), worse with each consecutive night; Pseudomonas and Acanthamoeba. <b>Inflammatory</b>: CLARE (Gram-negative endotoxin), CLPU (Gram-positive exotoxin), infiltrative keratitis. <b>Hypoxic</b>: overnight oedema, microcysts, neovascularisation, endothelial polymegathism. <b>Mechanical / immune</b>: CLPC, SEAL with stiff high-Dk lenses. And the lens isn't removed, so deposits and bacteria accumulate and problems are noticed later.</p>
<p class="q">"When would you accept extended wear?"</p>
<p>When the patient has a real need (shift work, military, can't handle lenses daily, bandage lens) and is a low-risk patient: healthy cornea and lids, no diabetes or immunosuppression, good hygiene, previous successful daily wear, can attend frequent reviews. Use the highest-Dk/t lens, build up nights gradually, recommend fewer nights than approved.</p>
<p class="q">"Silicone hydrogel or hydrogel?"</p>
<p>SiHy: much higher Dk/t (oxygen goes through the silicone, not the water), essential overnight, less hypoxia. Hydrogel: lower modulus (softer, fewer SEAL and localised CLPC), more wettable, less lipid; Dk/t low (Biotrue ONEday 42). Choose hydrogel if a SiHy causes SEAL/CLPC or comfort problems in a daily-wear patient.</p>
<p class="q">"High or low modulus?"</p>
<p>Modulus = stiffness. <b>High</b> (Air Optix N&amp;D ~1.4–1.5 MPa, AO HydraGlyde 1.0): easy to handle, doesn't fold, masks a little irregularity; but SEAL, localised CLPC, fluting, awareness. <b>Low</b> (MyDay 0.4): more comfortable ("feels softer"), drapes, fewer mechanical problems; but harder to handle. Biofinity 0.75 is moderate.</p>
</div>

<h3>Daily vs monthly: which complications differ?</h3>
<div class="tablewrap"><table class="t"><tr><th>Complication</th><th>DD vs monthly (good compliance)</th></tr>
<tr><td>CLPC</td><td>Less in DD (no deposit build-up)</td></tr>
<tr><td>MK</td><td>Lower risk of severe MK in DD: no case, no solution, no reuse. Overnight wear, water and poor hygiene are the biggest risk factors.</td></tr>
<tr><td>Solution toxicity, SICS, preservative allergy</td><td>None in DD</td></tr>
<tr><td>CLARE / CLPU / infiltrates</td><td>Fewer in DD (less bacterial bioburden)</td></tr>
<tr><td><b>Hypoxia</b></td><td><b>Comparable</b> if the Dk/t is similar: hypoxia depends on Dk/t and wearing time (overnight), not on replacement. Deposits barely change Dk/t. Both MyDay (100) and Biofinity (160) exceed the 24 needed for daily wear.</td></tr>
<tr><td>SEAL</td><td>Set by modulus, fit and lids, not modality</td></tr>
</table></div>`,
  },

  // ======================================================================== WEAK SPOT 2
  {
    id: 'solutions', title: 'Care systems and solutions', deck: 'care', weak: true,
    html: `
<p class="note-lead">Know three families, one named product in each, its active ingredients, its soak time, who it suits and who it doesn't. Then be able to teach the routine.</p>

<h3>The three families</h3>
<div class="tablewrap"><table class="t note-table">
<tr><th></th><th>Multipurpose solution (MPS)</th><th>Hydrogen peroxide (H₂O₂)</th><th>RGP systems</th></tr>
<tr><th>Examples</th><td><b>Opti-Free PureMoist</b> (Alcon), <b>Biotrue</b> (B+L), RevitaLens (J&amp;J), ReNu</td><td><b>AOSEPT Plus with HydraGlyde</b> (platinum disc), Oxysept 1-Step (catalase tablet)</td><td><b>Boston Advance</b> (cleaner + conditioning solution), <b>Boston Simplus</b> (one bottle), <b>Menicare Plus</b> (one bottle); <b>Menicon Progent</b> (protein remover)</td></tr>
<tr><th>How it works</th><td>One bottle cleans, rinses, disinfects and stores. Preservative/disinfectant (polyquaternium, PHMB, Aldox, alexidine).</td><td>3% peroxide disinfects, then a disc or tablet neutralises it to water and oxygen over ≥6 h. Preservative-free once neutralised.</td><td>Surfactant cleaner (rub) + conditioning solution that disinfects, wets and cushions; weekly or fortnightly protein removal.</td></tr>
<tr><th>Soak time</th><td>PureMoist ≥6 h; Biotrue ≥4 h; RevitaLens ≥6 h</td><td>≥6 h (AOSEPT Plus)</td><td>≥4 h (per insert); Progent 30 min every 2 weeks</td></tr>
<tr><th>Pros</th><td>Convenient, one bottle, travel, lens can be reinserted any time after the soak</td><td>Strongest, broadest disinfection; no preservatives; no rub step for soft lenses</td><td>Designed for rigid materials; keeps the surface wettable</td></tr>
<tr><th>Cons</th><td>Preservative sensitivity; SICS with some PHMB + SiHy pairings; must rub and rinse; weaker vs Acanthamoeba and fungi</td><td>≥6 h before wear; burning if not neutralised; needs its own case; never rinse with it or put it in the eye; one-step systems don't reliably kill cysts</td><td>Two bottles (Advance); soft lenses must never go in them (absorb preservatives, abrasive cleaner)</td></tr>
<tr><th>Choose for</th><td>Most reusable soft wearers; shift workers; travel; dry eye (PureMoist with HydraGlyde)</td><td>Preservative sensitivity or allergy, previous SICS, patients who won't rub, heavy depositors</td><td>Every RGP wearer (Menicare Plus / Simplus for simplicity; Advance two-step; AOSEPT is also RGP-approved)</td></tr>
<tr><th>Avoid for</th><td>Known preservative reactions</td><td>Anyone who may need lenses back in within 6 h (shift workers), poor compliers who might rinse with it</td><td>Soft lenses</td></tr>
</table></div>

<h3>Named products: actives you can quote</h3>
<ul>
<li><b>Opti-Free PureMoist</b>: Polyquad (polyquaternium-1) 0.001% + <b>Aldox</b> (myristamidopropyl dimethylamine) 0.0006%; <b>HydraGlyde</b> wetting agent (keeps lens moist, dry eye). Aldox gives activity against Acanthamoeba <i>trophozoites</i> and fungi, <b>not cysts</b>. ≥6 h. (Citrate is a buffer/cleaner, not the disinfectant.)</li>
<li><b>Biotrue MPS</b>: polyquaternium-1 + PHMB; hyaluronan; ≥4 h (the quicker MPS). PHMB has been linked with SICS in some SiHy pairings.</li>
<li><b>RevitaLens</b>: alexidine + polyquaternium-1; ≥6 h; good published activity against Acanthamoeba trophozoites.</li>
<li><b>AOSEPT Plus with HydraGlyde</b>: 3% H₂O₂ + platinum disc in the special case; ≥6 h; for soft and RGP.</li>
<li><b>Boston Advance</b>: daily cleaner (rub) + conditioning solution (store, disinfect, wet; can go in the eye). Rinse with sterile saline between, never tap water.</li>
<li><b>Boston Simplus</b> / <b>Menicare Plus</b>: one-bottle RGP MPS. Menicare Plus is for RGPs only (a common mistake was recommending it for Biofinity).</li>
<li><b>Menicon Progent</b>: A (sodium hypochlorite) + B (potassium bromide) mixed, 30 min, every 2 weeks (no more often than every 5 days): removes stubborn protein, restores wettability.</li>
<li><b>Saline</b>: rinsing only, never disinfects. <b>Tap water</b>: never, on lenses or case (Acanthamoeba).</li>
</ul>

<h3>How to choose (say the reason)</h3>
<ul>
<li>Ask about: <b>schedule</b> (shift work, sleeping soon after removal → MPS), <b>travel</b> (MPS one bottle, or DDs), <b>sensitivities and allergies</b> (→ H₂O₂ or DD), <b>dry eye</b> (PureMoist/HydraGlyde, or DD), <b>compliance</b> (won't rub → H₂O₂; poor hygiene → DD), <b>lens type</b> (soft vs RGP), <b>deposits</b> (peroxide or Progent).</li>
<li>Default for a reusable soft wearer: <b>MPS (Opti-Free PureMoist)</b> for convenience. Switch to <b>peroxide</b> for preservative sensitivity, SICS, or a patient who won't rub.</li>
<li>"Can't you just try another MPS after a reaction?" You can try one with a <i>different disinfectant class</i> (e.g. polyquad/Aldox instead of PHMB), but they may react again; peroxide removes preservatives completely, and a DD removes solutions entirely.</li>
<li>"Can't wait 6 hours?" Use an MPS with a shorter soak (Biotrue ≥4 h), keep a second pair/ DDs for quick turnarounds, or move to dailies. Never shorten the peroxide neutralisation.</li>
</ul>

<h3>Teach the routine (MPS, reusable soft)</h3>
<ol>
<li>Wash with soap and <b>dry</b> hands (lint-free towel) before touching lenses.</li>
<li>Remove one lens; put a few drops of MPS on it; <b>rub</b> each side ~10–20 s in your palm, even if the bottle says "no rub".</li>
<li><b>Rinse</b> with MPS (never water or saliva).</li>
<li>Store in <b>fresh</b> solution in a clean case; full soak time (≥6 h PureMoist). <b>Never top up</b> old solution.</li>
<li>Morning: insert; tip out solution, rinse the case with MPS (not water), wipe, leave <b>open, face down to air-dry</b> on a clean tissue, away from the toilet.</li>
<li>Replace the case every month (1–3 months at most); replace lenses on schedule (monthly = 30 days from opening); discard the bottle by its "use within" date after opening.</li>
<li>No water: no swimming, showering or tap water with lenses.</li>
</ol>
<h3>Teach the routine (peroxide)</h3>
<ol><li>Use only the case supplied with the disc/tablet; fill to the line.</li><li>Lenses into the basket, close, upright; ≥6 h; it fizzes (oxygen) as it neutralises.</li><li>Never rinse lenses with it, never put it in the eye un-neutralised (stinging, epithelial toxicity); if it happens, irrigate with saline.</li><li>Replace the case (and disc) every 3 months or per insert.</li></ol>
<h3>Teach the routine (RGP, Boston Advance)</h3>
<ol><li>After removal: cleaner on the lens, rub each side in the palm ~20 s.</li><li>Rinse with sterile saline (never tap water).</li><li>Store overnight in fresh conditioning solution (≥4 h).</li><li>Morning: insert straight from the conditioning solution (add a drop if needed).</li><li>Every 2 weeks: Progent (or weekly enzymatic).</li></ol>

<h3>Acanthamoeba: what kills it?</h3>
<ul>
<li>Main risk factor: <b>water</b> (tap, pool, hot tub, sea, shower), plus poor case hygiene and topping up.</li>
<li><b>Trophozoites</b>: Aldox (PureMoist) and alexidine (RevitaLens) have some activity; peroxide is effective.</li>
<li><b>Cysts</b>: no MPS reliably kills them, and one-step peroxide neutralises too quickly. <b>Moist heat</b> (~80 °C for 10 min) kills them, but it isn't used for modern soft lenses (damages and ages the lens, discolouration, impractical).</li>
<li>So the answer is <b>prevention</b>: no water contact; lenses exposed to water are discarded.</li>
</ul>

<h3>Solution problems to recognise</h3>
<ul>
<li><b>SICS</b>: diffuse superficial punctate staining ~2 h after insertion, peaks then fades; classic with PHMB solutions + some SiHys. Fix: change to a polyquad MPS or peroxide.</li>
<li><b>Preservative hypersensitivity</b> (thimerosal historically, now less common): red, itchy, sore with every insertion; can lead to SLK-like superior changes. Fix: peroxide or DD.</li>
<li><b>Peroxide burn</b>: immediate stinging; irrigate, check neutraliser, teach again.</li>
<li><b>Wrong system</b>: RGP solution on a soft lens (preservative uptake, toxicity) or soft MPS on an RGP (poor wetting).</li>
</ul>`,
  },

  {
    id: 'params', title: 'Lens numbers to quote', deck: 'params',
    html: `
<div class="tablewrap"><table class="t note-table">
<tr><th>Lens</th><th>Modality</th><th>Material</th><th>Dk/t</th><th>Modulus</th><th>Water</th><th>BC / dia</th><th>Range</th><th>Overnight</th></tr>
<tr><td><b>MyDay</b></td><td>Daily</td><td>stenfilcon A SiHy</td><td>100</td><td>0.4 (lowest)</td><td>54%</td><td>8.4 / 14.2</td><td>+8 to −12</td><td>No</td></tr>
<tr><td><b>MyDay toric</b></td><td>Daily</td><td>stenfilcon A</td><td>80</td><td>0.4</td><td>54%</td><td>8.6 / 14.5</td><td>+8 to −10; −0.75 to −2.25 DC; 10° axes</td><td>No</td></tr>
<tr><td>Dailies Total1 (toric)</td><td>Daily</td><td>delefilcon A (water gradient)</td><td>156 (127)</td><td>0.7</td><td>33% core</td><td>8.5 / 14.1</td><td>Toric to +4.00</td><td>No</td></tr>
<tr><td>Biotrue ONEday astig</td><td>Daily</td><td>nesofilcon A hydrogel</td><td>42</td><td>—</td><td>78%</td><td>8.4 / 14.5</td><td>Only DD to −2.75 DC (limited)</td><td>No</td></tr>
<tr><td>Acuvue Oasys 2-week</td><td>2-weekly</td><td>senofilcon A</td><td>147 (toric 129)</td><td>0.7</td><td>38%</td><td>8.4, 8.8 / 14.0</td><td>Toric to −2.75 DC</td><td>6 nights</td></tr>
<tr><td><b>Biofinity</b></td><td>Monthly</td><td>comfilcon A</td><td><b>160</b></td><td>0.75</td><td>48%</td><td>8.6 / 14.0</td><td>+8 to −12</td><td>6 nights / 7 days (AU since May 2024)</td></tr>
<tr><td><b>Biofinity toric</b></td><td>Monthly</td><td>comfilcon A</td><td><b>116</b></td><td>0.75</td><td>48%</td><td>8.7 / 14.5</td><td>+8 to −10; to −2.25 DC; 10° axes</td><td>6 nights</td></tr>
<tr><td><b>Biofinity XR toric</b></td><td>Monthly</td><td>comfilcon A</td><td>116</td><td>0.75</td><td>48%</td><td>8.7 / 14.5</td><td>±20; <b>−2.75 to −5.75 DC in 0.50 steps (no −3.00, −3.50)</b>; 5° axes</td><td>6 nights</td></tr>
<tr><td><b>Air Optix Night &amp; Day Aqua</b></td><td>Monthly</td><td>lotrafilcon A</td><td><b>175</b> (highest)</td><td><b>1.4–1.5</b> (high)</td><td><b>24%</b></td><td><b>8.4 and 8.6</b> / 13.8</td><td>Sphere only</td><td><b>Up to 30 nights</b></td></tr>
<tr><td>Total30 (astig)</td><td>Monthly</td><td>lehfilcon A</td><td>154 (123)</td><td>0.6</td><td>55%</td><td>8.4 / 14.2</td><td>Toric to −2.25 DC (AU)</td><td>No</td></tr>
</table></div>
<ul>
<li><b>Biofinity toric Dk/t is 116, not 160</b>; 160 is the sphere.</li>
<li><b>Biofinity is 6 nights</b> in Australia (not 29, not 7). Night &amp; Day is the 30-night lens.</li>
<li>Holden–Mertz: <b>24</b> no daytime oedema, <b>87</b> overnight (4%, same as no lens). Harvitt–Bonanno: <b>35</b> by day, <b>125</b> overnight to avoid anoxia anywhere in the cornea.</li>
<li>RGP materials: Boston XO (FSA, Dk 100) default; XO2 141; Menicon Z 163 (ISO); PMMA ≈ 0.</li>
</ul>`,
  },

  {
    id: 'rx', title: 'Converting the spectacle Rx', deck: 'rx',
    html: `
<ol>
<li><b>Draw the power cross</b>: e.g. −3.00/−4.00 x90 → −3.00 along 90, −7.00 along 180.</li>
<li><b>Vertex each meridian</b> over ±4.00: F<sub>c</sub> = F / (1 − dF), d = 0.012 m. −7.00 → −6.46; +6.00 → +6.47.</li>
<li><b>Rebuild</b> sphere/cyl: −2.90 / −3.56 x90.</li>
<li><b>Round to what is made</b>: sphere 0.25 steps (0.50 beyond ±6.00 in most), soft toric cyl −0.75 / −1.25 / −1.75 / −2.25 (XR: −2.75 to −5.75 in 0.50 steps). <b>Keep the spherical equivalent</b> when you move the cyl: half of the cyl change goes on the sphere.</li>
<li><b>Axis</b>: most torics 10° steps (XR 5°). An odd axis rounds by <b>nasal torque</b> (lenses tend to rotate nasally): RE rounds down (towards nasal = subtract), LE rounds up. e.g. LE x115 → x120.</li>
<li><b>Cyl too high for the lens</b> (e.g. a swimmer in MyDay toric): cut the cyl to −2.25 and add half the reduction to the sphere. RE −3.00/−3.50 → −3.50 (or −3.75)/−2.25; LE −3.75/−2.75 → −4.00/−2.25. Expect residual cyl on over-refraction.</li>
</ol>
<p><b>Quick vertex table (12 mm)</b>: −4.00→−3.82 · −5.00→−4.72 · −6.00→−5.60 · −7.00→−6.46 · −8.00→−7.30 · −10.00→−8.93 · +4.00→+4.20 · +5.00→+5.32 · +6.00→+6.47 · +8.00→+8.85.</p>
<p><b>Monovision near lens</b>: add the near add to the <i>spectacle</i> Rx first, then vertex. <b>Hyperopes</b> accommodate more in CLs than specs; <b>myopes</b> accommodate more in CLs, so they feel presbyopia sooner.</p>`,
  },

  {
    id: 'fit', title: 'Fit assessment, toric rotation and LARS', deck: 'fit',
    html: `
<h3>Soft fit checklist (say all of it)</h3>
<p>Settle 10–20 min, then: <b>VA</b> and <b>over-refraction</b> (spherical, then sphero-cyl on a toric) · <b>centration and coverage</b> (≈1 mm past the limbus all round, every gaze) · <b>movement</b> 0.2–0.5 mm on blink · <b>lag</b> 0.2–0.4 mm on upgaze · <b>tightness</b> push-up 40–60% · <b>orientation</b> of the toric mark and its stability · <b>surface wetting</b> and deposits · <b>edge</b> (fluting, conjunctival indentation) · <b>comfort</b>. Students kept forgetting <b>tightness</b> and <b>orientation</b>.</p>
<ul>
<li><b>Tight</b>: little/no movement, indentation/blanching ring, comfortable at first then red and sore, vision clear just after a blink then blurs. → Flatter BC (bigger mm) or smaller diameter; if only one BC, change brand/material; look for dehydration or dry eye. (N&amp;D: 8.4 → 8.6.)</li>
<li><b>Loose</b>: excessive movement and lag, decentration, edge stand-off, awareness, vision blurs after a blink then clears. → Steeper BC or larger diameter, or another brand.</li>
<li><b>Why tear exchange matters</b>: flushes debris, metabolic waste, inflammatory cells, bacteria and toxins from under the lens; a little oxygen. No movement → CLARE, infiltrates, hypoxia, limbal compression.</li>
<li><b>Why coverage matters</b>: protects limbal stem cells and vessels; an edge on the cornea causes staining and drying; decentration moves the optic (and toric axis) off the pupil; discomfort.</li>
<li><b>Choosing the BC</b>: soft BC ≈ flat K (mm) + ~0.8 mm, from keratometry or topography; in practice most lenses have one or two BCs, so fit empirically and judge by the fit assessment.</li>
</ul>
<h3>Toric stabilisation and why torics rotate</h3>
<p>Prism ballast (thicker at the base, inferiorly), peri-ballast, 8|4 ballast band, blink/dynamic stabilisation (thin top and bottom, thick at 3 and 9), truncation. Rotation comes mainly from the <b>lids acting on thickness differences</b> ("watermelon seed": the upper lid squeezes the thick zone away on each blink), not gravity. Asymmetric or slanted lids, tight lower lid, and the cyl's own thickness profile (minus cyl at x90 is thickest along 180) give a consistent rest position off 6 o'clock.</p>
<h3>LARS</h3>
<ul>
<li>As <b>you</b> see it: <b>Left Add, Right Subtract</b>. One clock hour = 30°.</li>
<li>RE: nasal = to your right → subtract. Temporal = to your left → add. LE: nasal = to your left → add.</li>
<li>e.g. RE x90 at 5 o'clock → 30° right → x60. RE x90, 20° temporal → x110.</li>
<li><b>The new lens sits where the old one did</b> (still at 5 o'clock); that's what puts the cyl on axis.</li>
<li>Only for a <b>stable</b> rotation. Fluctuating → let it settle, check the fit, change stabilisation design/brand.</li>
</ul>`,
  },

  {
    id: 'complications', title: 'Complications, grouped the way she asks', deck: 'complications',
    html: `
<div class="tablewrap"><table class="t note-table">
<tr><th>Group</th><th>Condition</th><th>Cause</th><th>Key signs</th><th>Management</th></tr>
<tr><td rowspan="2"><b>Infectious</b></td><td>MK (bacterial: Pseudomonas, Staph)</td><td>Overnight wear, poor hygiene, water, epithelial compromise</td><td>Pain, VA drop, central/paracentral dense infiltrate with epithelial defect, AC reaction</td><td>Remove lens, culture, intensive fortified/fluoroquinolone antibiotics, urgent referral</td></tr>
<tr><td>Acanthamoeba keratitis</td><td>Water exposure, tap water, poor case hygiene</td><td>Pain out of proportion, radial perineuritis, ring infiltrate, slow onset</td><td>Urgent referral; PHMB/chlorhexidine; prevention</td></tr>
<tr><td rowspan="3"><b>Inflammatory (sterile)</b></td><td>CLARE</td><td>Gram-negative endotoxin on the lens, after sleeping in it</td><td>Wakes with red, irritated, photophobic eye; diffuse fine infiltrates, no epithelial break</td><td>Remove; resolves; restart with fewer nights/ daily wear</td></tr>
<tr><td>CLPU</td><td>Gram-positive (S. aureus) exotoxins</td><td>Small round peripheral anterior-stromal infiltrate, overlying staining, mild pain</td><td>Remove lens; resolves in days; may leave faint scar</td></tr>
<tr><td>Infiltrative keratitis</td><td>Toxins, solutions, hypoxia</td><td>Small peripheral infiltrates, mild symptoms</td><td>Cease wear, review, address cause</td></tr>
<tr><td rowspan="2"><b>Hypoxic</b></td><td>Corneal hypoxia</td><td>Low Dk/t, overnight wear, tight lens</td><td>Epi: microcysts, vacuoles, thinning, ↓sensitivity · Stroma: oedema, striae (~5%), folds (~8%), haze, thinning · Endo: blebs, polymegathism, pleomorphism · Limbus: hyperaemia → neovasc</td><td>Higher Dk/t, less wear, no overnight, looser fit</td></tr>
<tr><td>Neovascularisation</td><td>Chronic hypoxia, inflammation, trauma</td><td>&gt;1–2 mm vessel ingrowth; deep vessels leak lipid</td><td>SiHy/RGP, reduce wear; ghost vessels persist</td></tr>
<tr><td rowspan="3"><b>Mechanical</b></td><td>SEAL</td><td>Stiff (high-modulus) soft lens + tight upper lid</td><td>Arcuate epithelial split 2–3 mm inside superior limbus, often asymptomatic</td><td>Stop until healed; lower modulus or different design</td></tr>
<tr><td>CLPC (localised)</td><td>Lens edge rubbing the tarsus (stiff SiHy)</td><td>Papillae in 1–2 areas</td><td>Lower modulus / different edge</td></tr>
<tr><td>Abrasion</td><td>FB under lens (esp. RGP), damaged lens, handling</td><td>Staining, pain</td><td>Remove, treat, prophylactic antibiotic</td></tr>
<tr><td rowspan="3"><b>Immune / toxic</b></td><td>CLPC (generalised)</td><td>Immune reaction to denatured deposits ± mechanical, atopy</td><td>Itch, mucus, lens moves up, giant papillae on upper tarsus</td><td>Cease or reduce; DD; peroxide; mast cell stabiliser; lower modulus</td></tr>
<tr><td>SICS</td><td>PHMB MPS + some SiHys</td><td>Diffuse SPK ~2 h after insertion</td><td>Change solution</td></tr>
<tr><td>SLK (CL-induced)</td><td>Preservatives (thimerosal), tight lens, hypoxia</td><td>Superior limbal redness, staining, fine infiltrates</td><td>Cease, PF care or DD</td></tr>
<tr><td rowspan="2"><b>RGP-specific</b></td><td>3 &amp; 9 staining → VLK</td><td>Drying beside the lens: high or low edge lift, thick edge, poor blinking</td><td>Triangular staining at 3 and 9; VLK = raised vascularised lesion</td><td>Edge redesign, blinking exercises, lubricants, larger lid-attached lens, or soft/scleral</td></tr>
<tr><td>Warpage, dimple veil, ptosis, binding</td><td>Flat/decentred lens, bubbles under steep lens, years of lid pulling, overnight</td><td>Spectacle blur, distorted Ks; dimples; ptosis</td><td>Refit</td></tr>
</table></div>
<ul>
<li><b>Transient</b> hypoxic signs: microcysts (clear over 1–3 months, often a rebound rise first), striae/folds (hours), blebs (minutes), limbal redness. <b>Permanent</b>: polymegathism and pleomorphism; deep vessels leave ghost vessels.</li>
<li><b>What leads to scarring?</b> MK above all (a hypoxic, fragile epithelium is easier to breach), lipid leaking from deep vessels, CLPU (faint).</li>
<li><b>Specular reflection</b> (endothelium): arms equal and opposite (~30° each side, ~60° apart), parallelepiped, bright epithelial reflex then focus back to the endothelial mosaic, <b>~40×</b>.</li>
<li><b>Microcysts</b>: marginal retro-illumination (reversed illumination). <b>Blebs</b>: dark non-reflecting areas in the endothelial mosaic.</li>
<li>SEAL is <b>not</b> an RGP complication. CLPU is <b>not</b> an infection.</li>
</ul>`,
  },

  {
    id: 'ew', title: 'Extended wear in detail', deck: 'ew',
    html: `
<ul>
<li><b>Oxygen</b>: open eye ~21% (~155 mmHg); closed ~8% (~55 mmHg) from the palpebral conjunctiva. The cornea swells ~3–4% overnight even without a lens. A lens adds a barrier; need Dk/t ~87 (Holden–Mertz) to 125 (Harvitt–Bonanno).</li>
<li><b>Why more infection</b>: hypoxia thins the epithelium, slows exfoliation and increases Pseudomonas binding; CL microtrauma; no tear exchange under a closed lid; bacteria and deposits accumulate on a lens that isn't removed or cleaned.</li>
<li><b>Lens</b>: Air Optix Night &amp; Day Aqua (Dk/t 175, 24% water, 1.4–1.5 MPa, BC 8.4/8.6, dia 13.8, sphere only, up to 30 nights). Alternatives: Biofinity (160 sphere, 0.75 MPa, 6 nights), Oasys 2-week (147, 6 nights).</li>
<li><b>Dk/t or modulus first?</b> Dk/t first: overnight is when the cornea is closest to hypoxia. Then watch for the cost of a stiff lens (SEAL, CLPC, awareness); if they appear, move to a lower-modulus EW lens (Biofinity) and accept fewer nights.</li>
<li><b>Low water in a SiHy</b>: oxygen goes through silicone, so low water costs no Dk; it dehydrates less overnight and is dimensionally stable. (In hydrogels Dk rises with water.)</li>
<li><b>Lower modulus does NOT increase tear exchange</b>: a softer lens drapes more closely. RGPs have the most tear exchange.</li>
</ul>
<h3>Patient selection</h3>
<p>Ask <b>why</b> they want EW. Suitable: real need, healthy eyes and lids, no dry eye or blepharitis, no diabetes or immunosuppression, non-smoker ideally, good hygiene, previous successful daily wear, can attend reviews, lives near help. Never a first-time wearer straight into EW.</p>
<h3>Minimising the risk (EW-specific, not the general hygiene list)</h3>
<ul>
<li>Highest Dk/t lens, with a good fit that moves.</li>
<li>Daily wear first (about 1 week), then build nights up gradually; <b>flexible wear</b>: fewer nights than approved, lens-free nights when possible.</li>
<li>Close reviews with a <b>hypoxia check each time</b>; adjust the nights to the corneal response.</li>
<li>Screen general health (diabetes, immunocompromise).</li>
<li>Red flags (<b>RSVP</b>: Redness, Sensitivity to light, Vision drop, Pain) → remove and come in same day; spare specs; lubricant on waking.</li>
<li>No swimming or showering in lenses; never exceed approved wear or replacement; don't wear expired lenses.</li>
<li>(Not "sleep less": Lily laughed at that.)</li>
</ul>
<h3>Review schedule</h3>
<ol>
<li>Fit + I&amp;R teach; daily wear ~1 week; review (comfort, vision, fit, handling, compliance).</li>
<li>First overnight → review <b>the next morning</b>, within a few hours of waking, lens in: overnight oedema (striae, folds) fades within hours.</li>
<li>Build to e.g. 6 nights → review at <b>1 week</b>.</li>
<li><b>1 month</b>, then <b>every 3 months</b> (vs 6–12 months for daily wear).</li>
<li>For <b>30 nights</b>: extend in steps (1 → 6 → 13 → 29 nights), only if each review shows no corneal response: no microcysts, striae or residual morning oedema, limbal redness or vessels, infiltrates, CLPC; lens moving; VA stable. "Approved for 30" is a maximum, not a target. Baseline endothelium to compare.</li>
</ol>`,
  },

  {
    id: 'lifestyle', title: 'Water, sport and travel', deck: 'lifestyle',
    html: `
<ul>
<li><b>Swimming</b>: ideally Rx goggles. If lenses: <b>soft dailies under tight goggles</b>, <b>discard after</b>, fresh pair or specs. If the lens feels stuck, rewet with sterile saline before removing. <b>Pool/tap water is hypotonic</b>: the lens swells, steepens, tightens. <b>Sea water is hypertonic</b>: the lens dehydrates and tightens. Never a monthly in the water, never rinse with tap water. Explain Acanthamoeba and Pseudomonas risk, worse with epithelial defects or dry eye. Spare specs or a spare pair of DDs.</li>
<li><b>Contact sport</b>: soft dailies (large, stable, rarely dislodge). Corneal RGPs dislodge and trap dust. <b>Keratoconus + sport → scleral</b> (vaults the cone, corrects irregular cyl, locked under the lids), or hybrid / custom KC soft in mild cases; plus protective eyewear.</li>
<li><b>Scuba</b>: soft lenses under a sealed mask; RGPs can trap bubbles with pressure changes.</li>
<li><b>Travel / remote</b>: dailies (no solutions), spare specs, plan for a red eye far from help; no overnight wear on a trip.</li>
<li><b>Shift workers</b>: dailies work if removed before sleep; peroxide is a poor choice (≥6 h); EW only with the full EW protocol.</li>
<li><b>Dusty, windy jobs</b>: soft over RGP; wraparound eyewear.</li>
</ul>`,
  },

  {
    id: 'rgp', title: 'RGP essentials', deck: 'rgp',
    html: `
<ul>
<li><b>Why sharper vision</b>: the rigid back surface holds its shape; tears fill the gap; tear and cornea indices are close, so ~90% of corneal cyl and nearly all irregularity are neutralised. Power is stable (no flexure or dehydration).</li>
<li><b>Design by astigmatism</b>: corneal &lt;2 D with low residual → spherical; high residual on a near-spherical cornea → front-surface toric (prism ± truncation); corneal &gt;2 D → back-surface toric or bitoric; SPE bitoric when refractive ≈ corneal cyl (works at any rotation); CPE bitoric when they differ.</li>
<li><b>Starting lens</b>: TD ≈ HVID − 2 (9.2–9.6); BOZD ≈ pupil + 1 mm; BOZR on flat K (0–1 D toricity), flat K + ¼ΔK (1–2 D), + ⅓ΔK (2–3 D), toric/bitoric ≥3 D. Tear lens: SAM-FAP (steeper add minus, flatter add plus), ~0.25 D per 0.05 mm.</li>
<li><b>Fluorescein</b>: alignment = thin even film, 0.4–0.5 mm edge band. Steep = central pool, mid-peripheral touch, bubbles. Flat = central touch, peripheral pooling, rocks. WTR + spherical lens = horizontal band of touch at 3 and 9.</li>
<li><b>Materials</b> (properties, not fit): Dk, wettability (wetting angle), rigidity/flexure and dimensional stability, hardness/scratch resistance, deposit resistance, specific gravity, refractive index. PMMA → silicone acrylate (more Dk, worse wetting, more deposits) → fluorosilicone acrylate (Boston XO Dk 100) → hyper-Dk (XO2 141, Menicon Z 163, softer, more flexure).</li>
<li><b>Deposits</b>: far fewer than soft lenses. Among RGPs, silicone acrylates attract more protein (methacrylic acid binds lysozyme); fluorine reduces it.</li>
<li><b>Care</b>: Boston Advance (cleaner rub → saline rinse → conditioning store), or Boston Simplus / Menicare Plus; Progent every 2 weeks.</li>
<li><b>New wearer reviews</b>: collection + teach; build wear (e.g. 4 h day 1, +1–2 h a day); ~1 week, 1 month, 3 months, then 6–12 monthly. Why so often: adaptation, handling, compliance, settled fit, 3 &amp; 9 staining, warpage.</li>
<li><b>Abrasion risk is higher</b> than soft: trapped foreign bodies, flat fit bearing, dislodgement, chipped lens.</li>
</ul>`,
  },

  {
    id: 'history', title: 'History and teaching', deck: 'history',
    html: `
<ul>
<li><b>History, each with its reason</b>: motivation and wearing time (modality) · occupation (screens, dust, chemicals, shift work) · hobbies (water, sport) · previous CL wear and problems · ocular history (dry eye, allergy, infections, surgery) · general health and medications (diabetes, atopy, immunosuppression, antihistamines, isotretinoin, HRT) · allergies · hygiene · dexterity.</li>
<li><b>Assessing hygiene</b>: ask (routine, water, sleeping in lenses, topping up), look (hands, nails, their case and lenses), watch (I&amp;R teach).</li>
<li><b>Fit first or teach first?</b> Fit first usually: know the lens works before teaching. Teach first when you doubt they can handle lenses (anxious, poor dexterity, small aperture, child). Either way they don't leave until they can insert and remove.</li>
<li><b>I&amp;R teach and aftercare advice</b>: hands, check lens (inside-out taco test), insertion, removal, care routine, case hygiene, wearing schedule build-up, replacement, no water, no sleeping (unless EW), what to do if lost or stuck, RSVP red flags, spare specs, aftercare dates.</li>
<li><b>Review schedule (soft daily wear)</b>: ~1 week (or 1–2 weeks), then 1–3 months, then 6–12 monthly.</li>
</ul>`,
  },

  {
    id: 'presbyopia', title: 'Presbyopia in contact lenses', deck: 'presbyopia',
    html: `
<ul>
<li><b>Options</b>: readers over distance CLs, monovision, multifocal soft (most are centre-near), modified monovision, RGP translating/aspheric multifocals.</li>
<li><b>Monovision</b>: distance in the dominant eye (+1.00 blur test or sighting test), near in the other. Loses some stereopsis and contrast; not for drivers at night who need both eyes, or pilots.</li>
<li><b>Multifocal</b>: Biofinity multifocal D (centre-distance) and N (centre-near); adds +1.00 and +1.50 → D in both eyes; +2.00 and +2.50 → D dominant, N non-dominant. Pupil size matters. Biofinity toric multifocal to −5.75 DC but adds only to +2.50; Proclear multifocal toric to +4.00.</li>
<li><b>Myopes</b> feel presbyopia sooner in CLs (more accommodation and convergence than in specs); <b>hyperopes</b> later.</li>
</ul>`,
  },
];
