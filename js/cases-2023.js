/* Oral cases rebuilt from the 2023 CL orals notes ("CL orals/2023 CL Orals Qs.pdf"), with model answers checked
 * against the answer doc written for the same questions ("CL orals/Contact-Lens-Orals (1).docx.pdf").
 * In 2023 Lily ran about 40 sessions from a handful of spectacle Rxs, each with its own theme: a low myope
 * (soft vs RGP, swimming), a -5 DC RGP grilling, two presbyope Rxs (multifocals, then care systems and EW),
 * a high-plus SiHy session, and three high-cyl Rxs (rotation by clock hour, DD for swimming, RGP torics,
 * hypoxia). Each case is one Rx and the questions she asked across every session that used it.
 * Every Rx conversion is recalculated (12 mm vertex, both meridians) and lens choices are checked against
 * data-lenses.js. Student answers that were wrong are corrected in the model answers. Biofinity was approved
 * for 29 nights of EW in 2023; in Australia it has been 6 nights since May 2024, and the answers say so.
 * Step types are described at the top of js/cases-2025.js.
 */
window.CASES = window.CASES || [];

window.CASES.push(
  // ------------------------------------------------------------------ LOW MYOPE: SOFT VS RGP, SWIMMING
  {
    id: 'y23-myope-swim', cat: 'soft', source: '2023 · Low myope', title: 'Low myope who swims, -1.50 DC',
    theme: 'Soft vs RGP · accommodation in CLs · toric rotation and LARS · swimming · Acanthamoeba',
    patient: '22 y/o university student, first-time wearer. Wants lenses for everyday wear and for swimming laps three times a week. Healthy, no medications.',
    spec: { R: [-3.0, -1.5, 168], L: [-4.5, -1.25, 10] },
    steps: [
      {
        phase: 'History', topic: 'lenschoice', type: 'mcq',
        q: `"Soft or rigid: when would you consider each?" (This was her opening question in nearly every 2023 myope session.)`,
        options: [
          `Soft first for most people: instant comfort, easy adaptation, stable on the eye for sport, fine for occasional wear. RGP when vision matters most or soft fails: high or irregular corneal cyl, keratoconus or scars, soft-lens complications, or a wearer who wants crisp optics and low running cost.`,
          `RGP first for most people because it is the safest and sharpest option, and soft only when a patient refuses RGPs after a trial. Comfort is a matter of adaptation, so it shouldn't decide the lens for a motivated patient.`,
          `Soft for anyone under 40 and RGP for anyone over 40, because older corneas need more oxygen and only rigid lenses give enough. Cyl doesn't change the choice, because both types correct up to about -6.00 DC from stock.`,
          `Soft for spherical Rxs and RGP for any astigmatism over -0.75 DC, because soft torics rotate and can't give stable vision. Most practices now fit all astigmats in rigid lenses for that reason.`,
        ],
        answer: 0,
        why: {
          1: `RGPs are safer and sharper, but the comfort and adaptation hurdle means most first-timers start in soft. Lily wanted the "when" for each, not one answer for everyone.`,
          2: `Age isn't the deciding factor and modern SiHy soft lenses give plenty of oxygen. Stock soft torics stop at -2.25 DC (XR to -5.75).`,
          3: `Soft torics handle low and moderate cyl well. Rotation is predictable and you compensate with LARS.`,
        },
        good: `Yes. Default to soft, and name the situations where RGP wins.`,
        bad: `Soft is the default (comfort, adaptation, sport). RGP is for optics or when soft fails: high or irregular cyl, ectasia, scars, soft complications.`,
        model: `<p><b>Soft</b>: comfortable from day one, short adaptation, large diameter so it stays put in sport, suits part-time wear, and comes in dailies. Downsides: higher infection risk, vision depends on the lens draping and (for torics) rotating correctly, ongoing cost.</p>
<p><b>RGP</b>: sharper vision because the tear lens neutralises corneal cyl and irregularity, lower MK risk, durable (a year or more), better tear exchange (about 10–20% per blink vs 1–2% for soft), less deposit. Downsides: initial awareness and adaptation, can dislodge in sport, 3 and 9 o'clock staining, not good for occasional wear.</p>
<p>So: fit soft first unless there's a reason for RGP: high regular corneal cyl, irregular cornea (keratoconus, post-graft, scars), soft lens complications (GPC, hypoxia), or a patient who wants the best optics.</p>`,
      },
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: `"Convert to a CL Rx." Soft toric cyls come in -0.75, -1.25, -1.75 and -2.25; MyDay toric and Biofinity toric axes are in 10° steps.`,
        accept: { R: { sph: [-3.0, -2.75], cyl: [-1.25], axis: [170, 165] }, L: { sph: [-4.25], cyl: [-1.25], axis: [10] } },
        good: `Correct. Both meridians vertexed, cyl rounded to one that's made, SE kept.`,
        bad: `Vertex both meridians. RE: -3.00 → -2.90 and -4.50 → -4.27, so -2.90/-1.37 → -3.00/-1.25 x170. LE: -4.50 → -4.27 and -5.75 → -5.38, so -4.27/-1.11 → -4.25/-1.25 x10.`,
        model: `<p><b>RE</b>: -3.00 → -2.90; -4.50 → -4.27. Exact -2.90/-1.37 x168, SE -3.58. Order <b>-3.00/-1.25 x170</b> (SE -3.63). x168 isn't made in 10° steps; 170 is 2° away.</p>
<p><b>LE</b>: -4.50 → -4.27; -5.75 → -5.38. Exact -4.27/-1.11 x10, SE -4.82. Order <b>-4.25/-1.25 x10</b>.</p>
<p>The 2023 notes wrote -3.00/-1.25 x168 for the right eye: fine as a calculated CL Rx, but you can't order x168 in a stock toric. Lily asked a variant with LE -3.75/-1.25 x100 → -3.50/-1.25 x100.</p>`,
      },
      {
        phase: 'Convert Rx', topic: 'rx', type: 'mcq',
        q: `"Why do we change the power for a contact lens? And what should you tell this myope about going from specs to contacts?"`,
        options: [
          `The vertex distance changes, so the effective power changes: a minus lens moved to the cornea needs less minus. In CLs a myope has to accommodate and converge more than in specs, sees things slightly bigger and gets a wider field, so near work may feel harder at first.`,
          `The CL sits closer to the eye so it needs more minus than the specs. In CLs a myope accommodates less than in specs, so reading becomes easier, and images look smaller because the lens is closer to the nodal point.`,
          `Power only changes because CL manufacturers label lenses in 0.25 D steps. The patient won't notice any difference in near work, image size or field of view, because the correction is the same once it is converted.`,
          `The tear lens under a soft CL adds power, so you reduce the minus to compensate. A myope will need a reading add in CLs from about age 30 because accommodation in CLs is always greater than in specs by about 1 D.`,
        ],
        answer: 0,
        why: {
          1: `Backwards. Moving a minus lens closer needs LESS minus; myopes accommodate MORE in CLs; images look bigger, not smaller.`,
          2: `It's an optical effect of vertex distance, and the patient does notice the change in near demand, magnification and field.`,
          3: `Soft lenses drape, so they form almost no tear lens. The extra accommodative demand is real but small, and doesn't mean an add at 30.`,
        },
        good: `Yes. Vertex distance, and the myope's near demand goes up.`,
        bad: `Effective power changes with vertex distance (less minus at the cornea). In CLs myopes accommodate and converge more, gain magnification and field.`,
        model: `<p>Effective power: F<sub>c</sub> = F / (1 − dF). Above ±4.00 D the difference matters; always vertex both meridians.</p>
<p><b>Tell the myope</b>: near work takes slightly more focusing and convergence than in specs (specs give a myope base-in prism at near and reduce accommodative demand), so an early presbyope may notice reading is harder; things look a little bigger (spec minification is gone); wider field of view, no peripheral distortion or ring scotoma; lenses won't fog or slip. A hyperope is the opposite: less accommodation in CLs, and images look smaller.</p>`,
      },
      {
        phase: 'Pick ONE lens', topic: 'lenschoice', type: 'mcq',
        q: `"What lens would you give this patient, and what type of lens is it?" She swims three times a week.`,
        options: [
          `CooperVision MyDay toric: a daily disposable silicone hydrogel toric (stenfilcon A, Dk/t 80, low modulus 0.4 MPa), axes in 10° steps. Dailies mean no case or solution, and a fresh lens after every swim.`,
          `CooperVision Biofinity toric: a monthly hydrogel toric (comfilcon A), because monthlies are cheaper for a three-times-a-week swimmer and can be cleaned with Opti-Free PureMoist after each swim.`,
          `Air Optix Night & Day: a monthly SiHy sphere with the highest Dk/t. Spherical equivalent will be fine for this cyl and the high Dk/t protects against infection in the pool.`,
          `Biofinity XR toric: the only lens that covers -1.25 DC at these axes, so it's the only option. It's a SiHy monthly that is approved for overnight wear, which helps after swimming.`,
        ],
        answer: 0,
        why: {
          1: `Biofinity is silicone hydrogel, not hydrogel. And cleaning doesn't make a monthly safe after water exposure: cysts survive MPS.`,
          2: `SE would leave -0.62/-0.55 D of cyl uncorrected, and Dk/t doesn't protect against Acanthamoeba from pool water.`,
          3: `-1.25 DC is a stock cyl in every common toric; XR is for -2.75 to -5.75. And overnight approval has nothing to do with swimming.`,
        },
        good: `Yes. A daily SiHy toric suits a swimmer best.`,
        bad: `For someone who swims: daily disposable toric. Name it (MyDay toric) and its type (DD SiHy, stenfilcon A, 10° axes).`,
        model: `<p><b>MyDay toric</b>, R -3.00/-1.25 x170, L -4.25/-1.25 x10. Daily disposable, silicone hydrogel (stenfilcon A), 54% water, Dk/t 80, modulus about 0.4 MPa, 8.6/14.5. Alternatives: Dailies Total1 for Astigmatism, Oasys 1-Day for Astigmatism.</p>
<p>Why dailies here: water exposure, part-time swimming wear, no case or solution to contaminate, a new lens after every swim. When Lily asked "and if they can't use dailies?" the answer is a monthly SiHy toric (Biofinity toric) with strict care, goggles, and a new pair after any water contact.</p>`,
      },
      {
        phase: 'Toric stability', topic: 'fitting', type: 'mcq',
        q: `"Do you expect a soft toric to rotate? Which way, how much, and do all lenses rotate that way?"`,
        options: [
          `Yes, most rotate a little nasally (about 5–10°) because the lids push them that way on the blink, but not every lens or eye does: some sit straight, some go temporal. You always watch the marking once it has settled and compensate with LARS.`,
          `No. Modern stabilisation designs hold a toric exactly where it was made, so you never see rotation on a well-fitting lens, and any rotation means the lens is too loose and must be refitted.`,
          `Yes, every lens always rotates exactly 10° temporally because the lower lid is higher temporally, so you add 10° to every right eye axis and subtract 10° from every left eye axis before you order.`,
          `Yes, but direction doesn't matter: you always order the spectacle axis and let the lens find its own position, because the stabilisation design corrects the axis automatically.`,
        ],
        answer: 0,
        why: {
          1: `Small, stable rotation is normal. It only matters if it's unstable or large, and you compensate for stable rotation.`,
          2: `The common pattern is nasal, not temporal, and you never apply a correction blindly: observe first.`,
          3: `The stabilisation keeps the lens stable, not at zero rotation. If it sits rotated, the cyl axis is off unless you compensate.`,
        },
        good: `Yes. Usually nasal, 5–10°, but observe every lens.`,
        bad: `Expect a small nasal rotation (5–10°), but check each eye: not all rotate nasally. Compensate stable rotation with LARS.`,
        model: `<p>Soft torics often settle with the marking slightly nasal (the lids sweep the lens nasally and down on the blink). Typical amount 5–10°. That's also why, when you have to round an axis, you round in the direction that pre-compensates nasal rotation (RE down, LE up).</p>
<p>But rotation varies with lid tension and position, lens design and fit, so Lily's follow-up "do ALL lenses rotate nasally?" wants <b>no</b>. Let the lens settle 10–20 minutes, look at the marking in primary gaze and after blinks, and only compensate if it's stable. Unstable rotation means a fit or design problem, not a LARS problem.</p>`,
      },
      {
        phase: 'Toric stability', topic: 'fitting', type: 'mcq',
        q: `Both lenses settle with the marking 10° to YOUR left (as you look at the patient), steady between blinks. "What do you order, and where will the marking sit on the new lenses?"`,
        options: [
          `Left add: RE x170 + 10 = x180, LE x10 + 10 = x20. The new lenses will still sit 10° to my left, and that's what I want, because the axis now allows for it.`,
          `Left subtract: RE x160, LE x180. The new lenses should then sit straight at 6 o'clock because the new axis cancels the rotation.`,
          `Left add: RE x180, LE x20. The new lenses will sit straight because ordering the compensated axis stops the lens rotating.`,
          `No change: rotation under 15° doesn't affect vision, so reorder the same lenses and tell the patient the axis will settle with wear.`,
        ],
        answer: 0,
        why: {
          1: `LARS is Left Add, Right Subtract, from your point of view. And the lens doesn't stop rotating: it rotates the same amount.`,
          2: `Right axes, wrong expectation. The new lens rotates the same 10°; the compensated axis means that rotated position is correct.`,
          3: `A 10° error with -1.25 DC leaves about 0.43 D of cyl (2C·sin θ). That's noticeable; compensate it.`,
        },
        good: `Yes. Left add, and the marking still sits 10° left.`,
        bad: `LARS from the examiner's view: rotated to your left → add. RE x180, LE x20. The new lens rotates the same, so the marking still sits 10° left.`,
        model: `<p><b>LARS</b>: Left Add, Right Subtract, judged as you look at the patient. Both rotated 10° to your left, so add 10 to the axis you trialled: RE x170 → <b>x180</b>, LE x10 → <b>x20</b>.</p>
<p>Notice that 10° to your left is temporal for the RE and nasal for the LE.</p>
<p>On the new lenses the marking still sits 10° to your left: same lens design, same lids, same rotation. The axis is now right because you built the rotation into it. Residual cyl if you didn't compensate: 2 × 1.25 × sin 10° ≈ 0.43 D.</p>`,
      },
      {
        phase: 'Lifestyle', topic: 'lifestyle', type: 'multi',
        q: `"Your patient wants to swim in their lenses. What do you tell them?" Select everything you'd say.`,
        options: [
          `Ideally don't: water (pool, sea, tap, spa) carries Acanthamoeba and other microbes that can bind to the lens, and Acanthamoeba keratitis is painful, hard to treat and can cost vision`,
          `Best option is prescription goggles with no lenses; if they must wear lenses, daily disposables under tight-fitting goggles`,
          `After swimming wait 15–20 minutes before removing (fresh water is hypotonic, so the lens tightens), rinse with saline if needed, then throw the lenses away and wash and dry hands`,
          `Remove lenses straight away and come in urgently with pain, redness, light sensitivity, watering or blurred vision`,
          `Never rinse lenses or the case with tap water, and never swim in monthlies they plan to reuse`,
          `Opti-Free PureMoist kills Acanthamoeba, so monthlies are fine as long as they soak them for 6 hours after swimming`,
        ],
        answers: [0, 1, 2, 3, 4],
        why: { 5: `Aldox has some activity against trophozoites only. Cysts survive MPS, so no solution makes reusing a swum-in lens safe.` },
        good: `That's the full answer: avoid, goggles, dailies, wait, discard, red flags.`,
        bad: `Lead with the risk (Acanthamoeba), then the safest options (Rx goggles, DD under goggles), what to do after (wait, rinse, discard) and the red flags.`,
        model: `<p>Acanthamoeba is a free-living amoeba in fresh water and soil. It binds to soft lenses, and keratitis causes severe pain out of proportion to signs, a ring infiltrate and radial perineuritis. Treatment takes months.</p>
<ol><li>Best: prescription goggles, no lenses.</li><li>If lenses: daily disposables plus tight goggles.</li><li>After: wait 15–20 min (pool water is hypotonic, the lens absorbs water and tightens; removing it early can strip epithelium), saline rinse if stuck, remove with clean dry hands and discard.</li><li>Never tap water on lenses or the case; never reuse a swum-in lens.</li><li>RSVP: redness, sensitivity to light, vision loss, pain → lenses out, come in.</li></ol>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'mcq',
        q: `"If their monthly lenses were contaminated with Acanthamoeba, would Opti-Free PureMoist get rid of it? Would hydrogen peroxide?"`,
        options: [
          `Neither reliably. PureMoist's Aldox has some activity against trophozoites with a full 6-hour soak, but not against cysts. 3% peroxide kills trophozoites, but one-step systems neutralise too quickly to reliably kill cysts. That's why swum-in lenses are discarded.`,
          `Yes to both. Polyquad in PureMoist kills all Acanthamoeba forms within 6 hours, and hydrogen peroxide kills 99.9% of all forms within an hour, so either system makes a monthly lens safe to reuse after swimming.`,
          `PureMoist yes, peroxide no. Aldox kills both trophozoites and cysts, whereas peroxide is neutralised by the platinum disc before it can act on any amoeba at all.`,
          `Peroxide yes, PureMoist no. Any peroxide system kills cysts completely because 3% peroxide is toxic to all microbes, whereas MPS preservatives have no effect on Acanthamoeba in any form.`,
        ],
        answer: 0,
        why: {
          1: `Polyquad is the antibacterial; Aldox is the antifungal/anti-amoebic agent and it doesn't kill cysts. The "99.9% in an hour" figure is for trophozoites.`,
          2: `Aldox doesn't kill mature cysts, and peroxide does kill trophozoites before neutralisation finishes.`,
          3: `Cysts need prolonged 3% exposure (two-step systems, hours). One-step systems drop the concentration within minutes.`,
        },
        good: `Yes. Neither system is a guarantee against cysts.`,
        bad: `Aldox (not Polyquad) works on trophozoites only. Peroxide kills trophozoites, but one-step systems neutralise before cysts reliably die.`,
        model: `<p><b>Opti-Free PureMoist</b>: Polyquad 0.001% (antibacterial) + Aldox 0.0006% (antifungal, some anti-Acanthamoeba activity against trophozoites after ≥6 h). Not cysts.</p>
<p><b>Hydrogen peroxide</b>: 3% kills trophozoites quickly. Cysts need prolonged exposure at 3% (two-step systems, several hours). One-step platinum-disc systems (AOSEPT Plus) start neutralising straight away, so cyst kill is unreliable.</p>
<p>Lily's follow-up in 2023: "so would you still be comfortable with them swimming in these lenses with MPS?" → No: dailies and discard.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ -5 DC: WHY RGP, WHICH RGP
  {
    id: 'y23-rgp-5dc', cat: 'rgp', source: '2023 · Low myope', title: 'Regular -5.00 DC: soft or RGP?',
    theme: 'Why RGP gives sharper vision · toric RGP choice and stabilisation · materials · 3 and 9 staining · safety ranking',
    patient: '27 y/o graphic designer. Wears soft torics now but finds vision "never quite sharp". Asks whether there is anything better. Healthy eyes.',
    spec: { R: [-1.0, -5.0, 180], L: [-1.0, -5.0, 180] },
    findings: 'Ks both eyes: 41.50 @ 180, 46.25 @ 90 (corneal cyl 4.75 D, with the rule, regular bow-tie on topography).',
    steps: [
      {
        phase: 'Pick ONE lens', topic: 'rgp', type: 'mcq',
        q: `"In a regular high-cyl patient, which is better, soft or RGP? Why?" (A 2023 student went down the RGP route here and said "she smashed me": know the why.)`,
        options: [
          `RGP. The tear lens trapped behind a rigid lens has nearly the same refractive index as the cornea, so it neutralises most of the corneal cyl optically, and the lens keeps its own shape instead of draping. Vision doesn't depend on a soft toric rotating correctly, and powers beyond stock soft ranges are easy.`,
          `Soft. A soft toric corrects the full cyl at any power and is just as sharp, because the material conforms to the cornea and so its back surface copies the corneal toricity exactly, with no rotation issues.`,
          `RGP, because rigid materials have a higher refractive index than soft lenses, so the lens itself bends light more strongly and corrects more cyl per millimetre of thickness.`,
          `Soft, because RGP lenses only correct spherical errors: any cyl over 2.00 D needs a soft toric and RGPs are reserved for keratoconus.`,
        ],
        answer: 0,
        why: {
          1: `Draping is exactly why soft lenses DON'T mask corneal cyl. Soft torics also rotate, and -5.00 DC is outside stock torics except XR.`,
          2: `The index of the lens isn't the mechanism. It's the tear lens filling the gap between a rigid back surface and the toric cornea.`,
          3: `Rigid lenses correct corneal cyl very well; toric RGP designs handle high and residual cyl.`,
        },
        good: `Yes. The tear lens is the answer she kept pushing for.`,
        bad: `The mechanism: a rigid lens holds its shape, the tear lens fills the gap and (index ≈ cornea) neutralises corneal cyl. Soft lenses drape and transfer the toricity.`,
        model: `<p>Tears (n 1.336) and cornea (1.376) are close in index, so once a rigid back surface holds the tears, the front of the cornea almost disappears optically: corneal cyl and irregularity are masked by the tear lens.</p>
<p>A soft lens drapes onto the cornea, so the cornea's toricity shows through on the front surface and has to be corrected by a toric lens that must also sit at the right axis. At -5 DC, a few degrees of rotation leave a lot of residual cyl (2C·sin θ: 5° → 0.87 D).</p>
<p>Lily kept asking "what more?": stable optics (no rotation dependence), better optical quality (fewer higher-order aberrations, masks irregular astigmatism), any power made to order, more tear exchange, lower infection risk. Same answer for corneal ectasia: RGP or scleral because the tear lens masks the irregular cornea.</p>`,
      },
      {
        phase: 'RGP design', topic: 'rgp', type: 'mcq',
        q: `Corneal cyl 4.75 D (41.50 @ 180, 46.25 @ 90). Refractive cyl at the corneal plane is about -4.60 D. "Which RGP design, and why?"`,
        options: [
          `SPE bitoric. Corneal cyl is over 2.00 D so the back surface must be toric to fit, and refractive cyl is about equal to corneal cyl (residual ≈ 0), so the front cyl only has to cancel the induced cyl. It behaves like a sphere optically, so rotation doesn't affect vision.`,
          `Spherical RGP. The tear lens neutralises all 4.75 D of corneal cyl, so a spherical lens gives perfect vision, and the fit will be stable on any cornea up to 6.00 D of toricity.`,
          `Front-surface toric with prism ballast. Residual cyl is the problem, so the back can stay spherical and the front corrects the remainder; the prism holds the axis.`,
          `Back-surface toric. Any cornea over 2.00 D gets a BST and the induced cyl it creates is always helpful, whatever the refractive cyl.`,
        ],
        answer: 0,
        why: {
          1: `Optically it would work, but a spherical lens rocks on a 4.75 D cornea: poor centration, flexure, staining and discomfort. Above about 2.5–3 D you need a toric back.`,
          2: `FST is for residual cyl on a cornea that a spherical back fits. Here the cornea is too toric for a spherical back, and there's no residual cyl.`,
          3: `A BST induces about 0.5 × ΔK of extra cyl. That only helps when refractive cyl is about 1.2–1.4 × corneal cyl; here they're equal, so the induced cyl needs cancelling.`,
        },
        good: `Yes. Toric back to fit, front cyl to cancel the induced cyl: SPE bitoric.`,
        bad: `Corneal cyl >2 D → toric back. Refractive ≈ corneal (no residual) → SPE bitoric. BST only if refractive ≈ 1.2–1.4 × corneal; CPE if residual cyl is left over.`,
        model: `<p>Refractive cyl at the cornea: -1.00 → -0.99; -6.00 → -5.60, so -4.61 D. Corneal cyl 4.75 D. <b>Residual ≈ 0</b>.</p>
<ul><li><b>Spherical</b>: fine up to about 2 D of corneal cyl; masks it with the tear lens.</li><li><b>FST</b>: spherical back, front cyl for residual cyl, needs prism ballast.</li><li><b>BST</b>: toric back; induced cyl ≈ 0.5 × back-surface ΔK helps only when refractive ≈ 1.2–1.4 × corneal.</li><li><b>SPE bitoric</b>: refractive ≈ corneal; front cyl cancels the induced cyl only, so it acts like a sphere and rotation doesn't blur.</li><li><b>CPE bitoric</b>: refractive ≠ corneal; front cyl corrects induced + residual, so it must not rotate.</li></ul>`,
      },
      {
        phase: 'RGP design', topic: 'rgp', type: 'mcq',
        q: `"How does a toric RGP stabilise on the eye? How do you pick the back curves?"`,
        options: [
          `A BST or bitoric is held by its toric back surface lining up with the toric cornea, like a key in a lock: no prism needed. Choose the BOZRs flatter than K by Mandell–Moore (for 4.75 D: flat meridian about 0.25 D flatter, steep about 1.25 D flatter) so there's enough tear exchange but still enough alignment to stop rotation.`,
          `Every toric RGP needs 1.5Δ base-down prism and truncation to stay put. Fit both back curves exactly on K so the lens can't move at all, because any movement lets it rotate.`,
          `Toric RGPs stabilise by being larger than the cornea so the lids hold them. Fit both back curves 1.00 D steeper than K so the lens vaults the cornea and can't rotate.`,
          `They don't need stabilising: rigid lenses never rotate because the upper lid holds them at 12 o'clock. Pick the back curve from the flat K only and order a spherical back.`,
        ],
        answer: 0,
        why: {
          1: `Prism ballast (± truncation) is for front-surface torics. Fitting exactly on K in both meridians gives too little tear exchange; Mandell–Moore flattens the steep meridian more.`,
          2: `Corneal RGPs are smaller than the cornea. A steep fit traps debris and reduces tear exchange.`,
          3: `Rigid lenses do rotate, which is why a CPE bitoric relies on back-surface alignment and an FST relies on prism.`,
        },
        good: `Yes. Back-surface alignment, and Mandell–Moore for the curves.`,
        bad: `A toric back aligns with the toric cornea and holds itself in place. Mandell–Moore: flatten the flat meridian a little and the steep meridian more.`,
        model: `<p><b>Stabilisation</b>: BST and bitorics align with the cornea's meridians. FSTs use prism ballast (about 1–1.5Δ base down) ± truncation. An SPE bitoric can rotate without blurring; a CPE can't.</p>
<p><b>Mandell–Moore</b> (from the 2023 answer doc): 2.00 D toricity: flat on K, steep 0.50 flatter; 2.50: 0.25/0.50; 3.00 and 3.50: 0.25/0.75; 4.00: 0.25/1.00; 5.00: 0.25/1.25. Here (4.75 D) about 41.25 D (8.18 mm) and 45.00 D (7.50 mm).</p>
<p><b>Tear lens</b>: a back curve 0.25 D flatter than K makes a -0.25 D tear lens, so you add +0.25 to that meridian's power (SAM-FAP: steeper add minus, flatter add plus). In mm, about 0.05 mm ≈ 0.25 D near 7.8 mm.</p>`,
      },
      {
        phase: 'Materials', topic: 'materials', type: 'mcq',
        q: `"What RGP materials are there? Give me one we commonly use. When would you use PMMA?"`,
        options: [
          `PMMA (Dk ≈ 0), silicone acrylates (siloxane adds Dk but hurts wettability), and fluorosilicone acrylates, which most lenses are today. Commonly Boston XO (hexafocon A, Dk 100) or XO2 (Dk 141), Menicon Z. PMMA is essentially never dispensed now: trial sets or historical lenses only.`,
          `Hydrogel, silicone hydrogel and PMMA. Boston XO is a silicone hydrogel with Dk 160, and PMMA is the material of choice for overnight Ortho-K because it is the most stable.`,
          `PMMA, CAB (cellulose acetate butyrate) and Boston XO, which is a brand name, not a material. PMMA is the first choice for first-time RGP wearers because it is the most comfortable and wettable.`,
          `Only two kinds: hard (PMMA) and soft (HEMA). Modern RGPs are PMMA with a surface coating, and PMMA is used whenever high Dk is needed.`,
        ],
        answer: 0,
        why: {
          1: `Boston XO is a fluorosilicone acrylate, not a SiHy. PMMA has no oxygen permeability; Ortho-K uses high-Dk FSA.`,
          2: `CAB existed but isn't used now, and PMMA is neither comfortable nor oxygen-permeable. (Boston XO is a trade name for a hexafocon A material, so naming it is fine.)`,
          3: `HEMA is a soft lens material, and modern RGPs are fluorosilicone acrylates, not coated PMMA.`,
        },
        good: `Yes. Know the families and name a real material.`,
        bad: `PMMA → silicone acrylate → fluorosilicone acrylate. Name Boston XO (Dk 100) or XO2 (141). PMMA isn't dispensed now.`,
        model: `<ul><li><b>PMMA</b>: Dk ≈ 0, very stable and wettable but causes chronic hypoxia. Not dispensed now (trial lenses, historic wearers).</li><li><b>Silicone acrylate</b> (Boston II, IV, Dk 12–19): siloxane raises Dk, but hydrophobic, so poorer wettability and more deposits.</li><li><b>Fluorosilicone acrylate</b>: fluorine improves wettability and deposit resistance at higher Dk. Boston EO (58), <b>Boston XO</b> (100), Boston XO2 (141), Menicon Z (163).</li></ul>
<p>Why Boston XO is so popular: a good balance of Dk, wettability, deposit resistance, durability and dimensional stability; widely available from Australian labs. Higher-Dk materials are softer, so more scratching, flexure and warpage.</p>`,
      },
      {
        phase: 'Complications', topic: 'complications', type: 'mcq',
        q: `"What complications are exclusive to RGPs? What exactly causes 3 and 9 o'clock staining?"`,
        options: [
          `3 and 9 staining, lens binding/adherence, corneal warpage, RGP-induced ptosis, dellen, VLK. 3 and 9 staining: the lens edge holds the lids off the peripheral cornea at 3 and 9, so the blink can't spread tears there (bridging), worse with incomplete blinks, excess or too little edge lift, thick edges or a low-riding lens; the area dries and stains.`,
          `SEAL, CLPC and CLARE are the RGP-specific problems. 3 and 9 staining is caused by preservative toxicity from RGP solutions, which pools at the lens edge.`,
          `Only lens loss. 3 and 9 staining is caused by hypoxia, because PMMA blocks oxygen at the lens edge, so it only happens with old PMMA lenses.`,
          `Giant papillary conjunctivitis is the only RGP-specific problem. 3 and 9 staining is an infection that starts at the limbus and needs antibiotics.`,
        ],
        answer: 0,
        why: {
          1: `SEAL, CLPC and CLARE are soft lens (mostly SiHy and EW) problems. 3 and 9 staining is a drying problem, not toxicity.`,
          2: `It happens with modern high-Dk RGPs too. It's about tear film and blinking, not oxygen.`,
          3: `CLPC happens with both types, and 3 and 9 staining is desiccation, not infection.`,
        },
        good: `Yes. Bridging and incomplete blinking.`,
        bad: `3 and 9 staining is desiccation: the edge bridges the lids off the peripheral cornea and the tears can't spread there.`,
        model: `<p><b>RGP-specific</b>: 3 and 9 o'clock staining → dellen → vascularised limbal keratitis (VLK); lens binding (especially overnight); corneal warpage and spectacle blur; RGP-induced ptosis; lens decentration or loss; foreign bodies under the lens.</p>
<p><b>3 and 9 cause</b>: bridging of the lids by the lens edge plus incomplete blinking; excessive or inadequate edge lift, thick edge, large or low-riding lens.</p>
<p><b>Mx</b>: improve the edge (lift, thinner edge), centration and diameter; blinking exercises; lubricants; refit if it progresses.</p>`,
      },
      {
        phase: 'Plan', topic: 'complications', type: 'mcq',
        q: `"Which is safer: rigid lenses, soft lenses, or Ortho-K?"`,
        options: [
          `Daily-wear RGP has the lowest microbial keratitis risk, then daily-wear soft (dailies lowest within soft), and anything slept in is higher. Ortho-K is worn overnight, so its risk is closer to soft extended wear than to daily-wear RGP, with Acanthamoeba a particular concern in children.`,
          `Soft lenses are safest because they're disposable; RGPs are the riskiest because they're reused for a year, and Ortho-K is safest of all because it's only worn while asleep when the eye is closed and protected.`,
          `They're identical: modern materials have removed any difference in infection risk, so you choose purely on vision and comfort.`,
          `Ortho-K is safest because the lens is removed in the morning and the cornea is lens-free all day, so the risk is lower than daily-wear RGP.`,
        ],
        answer: 0,
        why: {
          1: `Overnight wear is the biggest single risk factor for MK. A closed eye doesn't protect the cornea under a lens.`,
          2: `Risk varies a lot by lens type and especially by overnight wear.`,
          3: `Overnight wear drives the risk, whatever the cornea does during the day.`,
        },
        good: `Yes. Overnight wear is what raises the risk.`,
        bad: `Daily-wear RGP is the lowest risk; overnight wear (EW soft, Ortho-K) is the highest.`,
        model: `<p>Overnight wear is the biggest risk factor for MK (Stapleton 2008: daily-wear soft about 2 per 10,000 a year, overnight SiHy about 25 per 10,000; daily-wear RGP about 1 per 10,000). Ortho-K is overnight wear in a rigid lens: estimates are around 7–14 per 10,000 in children, with Acanthamoeba linked to tap-water rinsing.</p>
<p>Why RGPs are safer: no water content for microbes to absorb into, better tear exchange to flush debris, lens covers less of the cornea.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ PRESBYOPE: MULTIFOCALS
  {
    id: 'y23-presby-mf', cat: 'presbyopia', source: '2023 · Presbyope', title: 'Hyperopic presbyope with cyl',
    theme: 'Presbyopic options · RGP multifocals · monovision vs MF · dominance · LARS 10° nasal · sleeping in lenses',
    patient: '48 y/o accountant. Wears progressives and wants contacts for work and weekends. Add +1.75. Pupils 3.5 mm in room light. Healthy.',
    spec: { R: [4.0, -1.0, 170], L: [3.0, -2.0, 10] },
    findings: 'Add +1.75 OU.',
    steps: [
      {
        phase: 'History', topic: 'presbyopia', type: 'multi',
        q: `"What contact lens options are there for a presbyope?" Select all that are real options.`,
        options: [
          `Single-vision distance CLs with reading glasses over them`,
          `Monovision: dominant eye for distance, the other for near`,
          `Soft simultaneous-vision multifocals (centre-near or centre-distance, aspheric or concentric)`,
          `RGP multifocals: translating (alternating) or simultaneous (aspheric) designs`,
          `Modified monovision: a multifocal in one eye and single vision (or a higher-add multifocal) in the other`,
          `Bifocal spectacles worn over multifocal CLs as the standard first fit`,
        ],
        answers: [0, 1, 2, 3, 4],
        why: { 5: `Not a standard option. Reading glasses over distance CLs, yes; bifocal specs over multifocals would double up the add.` },
        good: `Yes. And she always asked next: "is RGP an option?" Yes.`,
        bad: `List all five: distance CLs + readers, monovision, soft MF, RGP MF, modified monovision.`,
        model: `<p>Options: <b>distance CLs + readers</b> (simplest, full binocularity, but needs specs for near); <b>monovision</b>; <b>soft multifocal</b>; <b>RGP multifocal</b>; <b>modified monovision</b>. Toric soft multifocals exist for astigmats: Biofinity toric multifocal and Proclear Multifocal Toric.</p>`,
      },
      {
        phase: 'Presbyopia', topic: 'presbyopia', type: 'mcq',
        q: `"How does an RGP multifocal work? Is it the same as a soft multifocal?"`,
        options: [
          `Not quite. Translating (alternating) RGPs have a distance segment on top and near below: the lower lid holds the lens as the eye looks down, so the pupil moves into the near zone (truncation or prism keeps it oriented). Simultaneous RGPs (aspheric back surface, usually centre-distance) work like soft multifocals: both images at once and the brain picks.`,
          `Yes, identical: all multifocals are simultaneous-vision lenses with a centre-near zone, and translation is impossible because rigid lenses don't move on the eye.`,
          `RGP multifocals work by making the lens slightly steep so it flexes on the blink, producing extra plus for reading each time the patient blinks.`,
          `RGP multifocals use a diffractive grating like an IOL, splitting light 50/50 between distance and near; soft multifocals use translation instead.`,
        ],
        answer: 0,
        why: {
          1: `Rigid lenses do move (that's how translating designs work), and RGP simultaneous designs are usually centre-distance aspheric.`,
          2: `Flexure is a fitting problem, not a near-vision design.`,
          3: `That's a diffractive IOL. Soft multifocals are simultaneous, not translating.`,
        },
        good: `Yes. Translating vs simultaneous is what she wanted.`,
        bad: `Two RGP families: translating (alternating: the lens is pushed up by the lower lid so you look through the near segment) and simultaneous aspheric (like soft MFs).`,
        model: `<p><b>Translating / alternating</b>: segmented or annular bifocal; the lens rests on the lower lid and translates up in downgaze; needs good lid position, prism ballast and/or truncation. Clear vision at each distance with less ghosting.</p>
<p><b>Simultaneous</b>: aspheric (eccentricity gives increasing plus toward the periphery) or concentric; vision depends on pupil size and centration, like soft MFs.</p>
<p>Soft multifocals are almost all simultaneous: centre-near (most: Air Optix MF, DT1 MF, Biofinity MF N lens) or centre-distance (Biofinity MF D lens).</p>`,
      },
      {
        phase: 'Presbyopia', topic: 'presbyopia', type: 'multi',
        q: `"What decides monovision vs multifocal?" Select every factor you'd weigh.`,
        options: [
          `The add: monovision works best with low adds; high adds make the anisometropia too big to tolerate`,
          `Visual demands: anyone who needs stereopsis (drivers at night, pilots, surgeons, ball sports, trades) is better in multifocals`,
          `Pupil size: very small or very large pupils make simultaneous multifocals less predictable`,
          `Astigmatism: toric multifocals exist but the range is narrower; monovision with torics is easy`,
          `Strength of ocular dominance and how well they suppress blur in one eye`,
          `Monovision is always better because it is cheaper, so cost should lead the decision`,
        ],
        answers: [0, 1, 2, 3, 4],
        why: { 5: `Lily disliked price-led answers. Lead with optics and lifestyle, mention cost last.` },
        good: `Yes. Add, demands, pupils, cyl, dominance.`,
        bad: `Weigh the add, stereo demands, pupil size, cyl and dominance. Don't lead with price.`,
        model: `<p><b>Monovision</b>: quick to adapt to, works with any Rx including toric, not pupil-dependent, best with lower adds. Cost: reduced stereopsis and contrast at distance, night driving glare in the near eye, doesn't suit a one-eyed patient.</p>
<p><b>Multifocal</b>: keeps binocularity and stereopsis; cost: some loss of contrast, halos/ghosting (worse at night), pupil-dependent. <b>Who benefits from stereopsis</b>: drivers, pilots, surgeons and dentists, tradespeople on ladders, ball-sport players.</p>
<p>Pupil size: a small pupil sees only the centre zone, so a centre-near lens can blur distance; a big pupil in dim light lets the outer zone flood in, giving halos. Large pupils → monovision is less affected.</p>`,
      },
      {
        phase: 'Presbyopia', topic: 'presbyopia', type: 'mcq',
        q: `"How do you determine dominance? Which kind, and why that one?"`,
        options: [
          `Sensory dominance: with the distance Rx in a trial frame, both eyes open, the patient looks at a distance target while you hold +1.50 over one eye then the other. The eye where the blur bothers them more is dominant, so it gets distance. Sensory beats sighting dominance because it's measured binocularly with blur, which is what monovision or a MF demands.`,
          `Sighting dominance with the hole-in-card (Miles) test is the only valid method because it's measured monocularly, which is how the patient uses each lens.`,
          `Measure the VA of each eye: the eye with the better VA is dominant and gets the near lens, because it can tolerate more blur.`,
          `Ask which hand the patient writes with: the same-side eye is dominant and gets distance.`,
        ],
        answer: 0,
        why: {
          1: `Sighting dominance (a monocular pointing task) is a weaker predictor. Lily asked "why sensory over sighting?": because it's binocular blur suppression.`,
          2: `VA doesn't tell you dominance, and the dominant eye usually gets DISTANCE.`,
          3: `Handedness doesn't predict ocular dominance reliably.`,
        },
        good: `Yes. Sensory, binocular, with +1.50.`,
        bad: `Sensory dominance: distance Rx on, both eyes open, +1.50 over each eye in turn; the eye that notices the blur more is dominant (distance).`,
        model: `<p><b>Sighting</b> (Miles, hole-in-card): monocular alignment task. <b>Sensory</b> (+1.50 blur test, binocular): better predicts which eye tolerates blur, so it's the one to use.</p>
<p><b>Near dominance</b> (2023 follow-up: "with distance or near Rx?"): with the near Rx in place, +1.50 blurs the near target, so the eye where the blur is more noticeable is near-dominant. With only distance Rx in place, +1.50 improves near, so the eye whose improvement is more noticeable is near-dominant. Say which set-up you use. Some fitters give a strongly near-dominant eye the near lens.</p>`,
      },
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: `"Convert the distance Rx to a CL Rx." Soft toric cyls -0.75, -1.25, -1.75, -2.25.`,
        accept: { R: { sph: [4.25], cyl: [-1.25], axis: [170] }, L: { sph: [3.25], cyl: [-2.25], axis: [10] } },
        good: `Correct. Plus powers go UP when vertexed.`,
        bad: `Plus gets more plus at the cornea. RE: +4.00 → +4.20, +3.00 → +3.11: +4.20/-1.09 → +4.25/-1.25 x170. LE: +3.00 → +3.11, +1.00 → +1.01: +3.11/-2.10 → +3.25/-2.25 or +3.00/-1.75 x10.`,
        model: `<p><b>RE</b>: +4.00 → +4.20; +3.00 → +3.11. Exact +4.20/-1.09 x170, SE +3.66 → <b>+4.25/-1.25 x170</b> (SE +3.63).</p>
<p><b>LE</b>: +3.00 → +3.11; +1.00 → +1.01. Exact +3.11/-2.10 x10, SE +2.06 → <b>+3.25/-2.25 x10</b> or +3.00/-1.75 x10 (both SE +2.13).</p>
<p>The same session ran with RE x120 too: identical powers, axis 120.</p>`,
      },
      {
        phase: 'Pick ONE lens', topic: 'lenschoice', type: 'mcq',
        q: `"Which lens would you give for distance? And a toric multifocal option?"`,
        options: [
          `Single vision: Biofinity toric (or MyDay toric for part-time wear): +4.25/-1.25 x170, +3.25/-2.25 x10. Toric multifocal: Biofinity toric multifocal (SiHy, 5° axes, cyl to -5.75) or Proclear Multifocal Toric (hydrogel), with a D lens in the dominant eye and N in the other as needed.`,
          `Air Optix Night & Day for both eyes, because high plus needs high Dk/t and the cyl is low enough to leave uncorrected.`,
          `Biofinity XR toric for both, because +4.25 is beyond the range of every standard toric lens.`,
          `There is no toric multifocal soft lens, so this patient has to have monovision or RGPs.`,
        ],
        answer: 0,
        why: {
          1: `AO N&D is a sphere: SE would leave up to -2.10 D of cyl uncorrected in the LE.`,
          2: `Standard torics go to about +8.00 (Biofinity toric, MyDay toric). XR is for higher cyl.`,
          3: `Biofinity toric multifocal and Proclear Multifocal Toric both exist.`,
        },
        good: `Yes. Name the SV toric and the toric MF.`,
        bad: `SV: Biofinity toric or MyDay toric. Toric MF: Biofinity toric multifocal or Proclear Multifocal Toric.`,
        model: `<p>Both cyls and powers are stock: Biofinity toric (+8.00 to -10.00, -0.75 to -2.25 DC, 10° axes) or MyDay toric. For multifocal: Biofinity toric multifocal (comfilcon A SiHy, made to order, 5° axes, cyl -0.75 to -5.75, D and N designs) or Proclear Multifocal Toric (omafilcon B hydrogel).</p>`,
      },
      {
        phase: 'Toric stability', topic: 'fitting', type: 'mcq',
        q: `"Both lenses rotate 10° nasally. What's your final lens, and how will it look on the eye?"`,
        options: [
          `RE nasal is to my right: subtract, x170 → x160. LE nasal is to my left: add, x10 → x20. Final: R +4.25/-1.25 x160, L +3.25/-2.25 x20. On the eye the markings will still sit 10° nasal, and that's correct because the axis allows for it.`,
          `Nasal is always "add": R x180, L x20. On the eye the markings will sit straight at 6 o'clock.`,
          `RE subtract, LE add: R x160, L x20, and the markings will now sit straight because you cancelled the rotation.`,
          `RE add, LE subtract: R x180, L x180 (x0). The markings will still sit 10° nasal.`,
        ],
        answer: 0,
        why: {
          1: `Nasal is a different direction for each eye as you look at the patient: right for the RE, left for the LE.`,
          2: `Right axes, but the lens still rotates the same 10°. The marking won't sit straight.`,
          3: `Backwards: RE nasal rotation is to your right, so subtract.`,
        },
        good: `Yes. Opposite signs for the two eyes, and the marking stays rotated.`,
        bad: `Facing the patient: RE nasal = your right = subtract; LE nasal = your left = add. The new lens still sits 10° nasal.`,
        model: `<p>Picture the patient: their right eye is on your left, their nose in the middle. RE nasal rotation turns the lens to your right → <b>subtract</b>; LE nasal → your left → <b>add</b>.</p>
<p>R +4.25/-1.25 <b>x160</b>, L +3.25/-2.25 <b>x20</b>. The new lenses rotate the same 10° nasal; the axis now lands where the spectacle axis is.</p>`,
      },
      {
        phase: 'Extended wear', topic: 'ew', type: 'mcq',
        q: `"What if they want to sleep in the lenses? What concerns you, apart from hypoxia?"`,
        options: [
          `Microbial keratitis first (overnight wear is the biggest risk factor, about 5–10× daily wear), then inflammatory events: CLARE and CLPU, infiltrates, CLPC; plus hypoxia, lens binding and debris trapped under the lens. If they still insist, a high-Dk SiHy approved for EW, with close reviews.`,
          `Only hypoxia, and modern SiHy lenses have solved that, so there's no reason to discourage sleeping in any lens.`,
          `Dryness only: the lens dries out overnight, so they can sleep in any lens as long as they use rewetting drops in the morning.`,
          `The only risk is the lens falling out during sleep, so tell them to sleep on their back.`,
        ],
        answer: 0,
        why: {
          1: `High Dk SiHy lenses reduced hypoxia but NOT the risk of MK with overnight wear.`,
          2: `The infection and inflammation risks matter more than dryness.`,
          3: `Lens loss isn't the concern; infection is.`,
        },
        good: `Yes. Infection first, then inflammation, then hypoxia.`,
        bad: `Overnight wear → MK risk ↑ (closed eye: less oxygen, warmer, stagnant tears, debris trapped). Then CLARE, CLPU, CLPC, hypoxia.`,
        model: `<p>Closed eye: oxygen drops from 21% to about 8%, temperature rises, tears stagnate, no blink to clear debris, epithelium thins and adheres less, so microbes bind and invade. Lead with <b>MK</b> (pain, redness, photophobia, discharge: emergency), then <b>CLARE</b>, <b>CLPU</b>, <b>IK</b>, <b>CLPC</b>, hypoxia (microcysts, oedema, striae and folds, neovascularisation, endothelial changes).</p>
<p>"If they really insist": high-Dk SiHy approved for EW (Air Optix Night & Day Aqua, up to 30 nights; Air Optix plus HydraGlyde up to 6 nights). In 2023 Biofinity was 29 nights; in Australia it's been 6 nights since May 2024. Review after the first night, 1 week, 1 month, then 3-monthly.</p>`,
      },
      {
        phase: 'Complications', topic: 'complications', type: 'match',
        q: `"Signs of hypoxia, layer by layer, and which ones are permanent?" Match each.`,
        rows: [
          { label: 'Epithelium', options: ['Microcysts and vacuoles, oedema, thinning, ↓ sensitivity', 'Striae and folds', 'Blebs', 'Polymegethism'], answer: 0 },
          { label: 'Stroma', options: ['Microcysts', 'Oedema: striae (~5%), folds (~8%), haze; chronic thinning', 'Blebs', 'SEAL'], answer: 1 },
          { label: 'Endothelial blebs', options: ['Permanent', 'Transient: within minutes of lens wear, gone soon after removal', 'Only in RGP wearers', 'A sign of infection'], answer: 1 },
          { label: 'Polymegethism / pleomorphism', options: ['Resolves in a week', 'Essentially permanent: the endothelium doesn\'t regenerate', 'Only seen with dailies', 'Stromal'], answer: 1 },
        ],
        good: `Good. Blebs temporary, polymegethism permanent was a 2023 follow-up.`,
        bad: `Epithelium: microcysts, oedema. Stroma: striae, folds, haze. Endothelium: blebs (transient), polymegethism and pleomorphism (permanent).`,
        model: `<p><b>Why the endothelium matters</b>: a single layer of cells that don't regenerate; its pump keeps the stroma dehydrated and clear. Chronic hypoxia (acidosis from lactate and CO₂) changes cell size and shape; polymegethism reduces pump reserve, so the cornea copes less well with stress, surgery or ageing, and the change is essentially permanent.</p>
<p>Blebs appear within 10–20 minutes of lens insertion (local acidosis) and fade within about an hour of removal.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ PRESBYOPE: CARE SYSTEMS AND EW
  {
    id: 'y23-plus-care', cat: 'presbyopia', source: '2023 · Presbyope', title: 'High plus, high cyl presbyope',
    theme: 'XR toric · Biofinity vs Proclear · MPS vs peroxide · Aldox · EW suitability and reviews · swimming',
    patient: '46 y/o hiker and keen swimmer, first-time wearer. Uses readers over progressives. Add +1.50. Healthy, no medications.',
    spec: { R: [4.0, -3.0, 25], L: [5.5, -2.5, 10] },
    findings: 'Add +1.50 OU.',
    steps: [
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: `"Convert to a CL Rx." Biofinity XR toric cyls: -2.75 to -5.75 in 0.50 D steps, axes in 5° steps.`,
        accept: { R: { sph: [4.25], cyl: [-3.25], axis: [25] }, L: { sph: [5.75, 6.0], cyl: [-2.75], axis: [10] } },
        good: `Correct. Both cyls are XR cyls, and the 5° axes take x25 as is.`,
        bad: `RE: +4.00 → +4.20, +1.00 → +1.01: +4.20/-3.19 → +4.25/-3.25 x25. LE: +5.50 → +5.89, +3.00 → +3.11: +5.89/-2.78 → +5.75/-2.75 x10 (or +6.00).`,
        model: `<p><b>RE</b>: +4.00 → +4.20; +1.00 → +1.01. Exact +4.20/-3.19 x25, SE +2.61 → <b>+4.25/-3.25 x25</b>.</p>
<p><b>LE</b>: +5.50 → +5.89; +3.00 → +3.11. Exact +5.89/-2.78 x10, SE +4.50 → <b>+5.75/-2.75 x10</b> (SE +4.38) or +6.00/-2.75 (SE +4.63).</p>
<p>Both cyls are beyond stock torics (-2.25) → <b>Biofinity XR toric</b>, which also comes in 5° axes, so x25 needs no rounding.</p>`,
      },
      {
        phase: 'Materials', topic: 'materials', type: 'mcq',
        q: `"Why Biofinity over Proclear? What's the difference between hydrogel and silicone hydrogel?"`,
        options: [
          `Biofinity (comfilcon A) is silicone hydrogel: siloxane carries oxygen, so Dk/t is about 116 for the toric despite only 48% water. Proclear (omafilcon) is a hydrogel: oxygen travels through water, so 62% water still gives a Dk/t of only about 40. High plus, high cyl torics are thick, so oxygen matters here. Proclear's phosphorylcholine resists dehydration, which can suit dry eyes.`,
          `Proclear is a silicone hydrogel with higher Dk/t, while Biofinity is a hydrogel that suits dry eyes better because it has more water.`,
          `There's no real difference: both are monthly lenses with the same Dk/t, so choose on price.`,
          `Hydrogel lenses have higher Dk/t than silicone hydrogels because more water carries more oxygen, so Proclear is better for a thick plus lens.`,
        ],
        answer: 0,
        why: {
          1: `Backwards: Biofinity is the SiHy, Proclear the hydrogel.`,
          2: `Dk/t differs about threefold, which matters in a thick plus toric.`,
          3: `In hydrogels Dk rises with water content but stays far below SiHy, where siloxane carries the oxygen.`,
        },
        good: `Yes. Oxygen through silicone vs through water.`,
        bad: `SiHy: oxygen through siloxane, high Dk at low water. Hydrogel: oxygen only through water, so low Dk.`,
        model: `<p><b>Hydrogel</b>: Dk depends on water content; higher water → more Dk but more dehydration, more protein deposits. Softer (lower modulus) and often comfortable.</p>
<p><b>SiHy</b>: siloxane gives high Dk independent of water; lower water; stiffer (higher modulus); more lipid deposits; needs surface treatment or wetting agents. Fewer hypoxic signs (limbal redness, neovascularisation, microcysts).</p>
<p><b>Dk/t is quoted at -3.00 D</b> (centre thickness of a -3.00 lens). A +5.75 toric is far thicker centrally, so real Dk/t is lower: the central cornea under a thick plus lens is the most hypoxic part.</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'mcq',
        q: `"What do you tell someone wearing monthlies, and what solution would you give? Why that one?" (She grilled one student on Biotrue's 4 hours vs Opti-Free's 6.)`,
        options: [
          `Replace monthly from the day the pack is opened, rub and rinse every night, fresh solution every time, never top up, rinse and air-dry the case, new case every month or so, no water. Opti-Free PureMoist: Polyquad plus Aldox, broad spectrum including fungi and some anti-Acanthamoeba activity, but it needs 6 hours. Biotrue (PHMB + polyquaternium) needs 4 h and can cause SICS with some SiHys.`,
          `Monthlies can be worn until they feel uncomfortable. Any solution works, and topping up the case with fresh solution is fine as long as the lenses soak overnight.`,
          `Biotrue, because it disinfects in 4 hours so it must be twice as strong, and it has no preservatives so it suits everyone.`,
          `Hydrogen peroxide for everyone, because MPS can't disinfect SiHy lenses at all.`,
        ],
        answer: 0,
        why: {
          1: `Replacement is by date, not comfort. Topping up dilutes the disinfectant and contaminates the case.`,
          2: `Soak time is set by testing each product, not a measure of strength, and Biotrue is preserved (PHMB, polyquaternium-1).`,
          3: `MPS are approved for SiHy lenses. Peroxide is a good choice, not the only one.`,
        },
        good: `Yes. Routine, product, actives, soak time, and why.`,
        bad: `Give the routine (rub, rinse, fresh solution, case care) and a named solution with its actives and soak time.`,
        model: `<p><b>Opti-Free PureMoist</b>: Polyquad 0.001% (bacteria) + Aldox 0.0006% (fungi, Acanthamoeba trophozoites), HydraGlyde wetting agent, ≥6 h.</p>
<p><b>Biotrue MPS</b>: PHMB + polyquaternium-1, hyaluronan; ≥4 h. PHMB can cause solution-induced corneal staining with some SiHy lenses.</p>
<p><b>Why more than one disinfectant?</b> Each covers different organisms (broader spectrum), and lower concentrations of each mean less toxicity. Other two-agent solutions: Biotrue, Boston Simplus (RGP).</p>
<p><b>Compliance</b>: demonstrate, give written instructions, explain why each step matters, simplify (one bottle or peroxide), check at every aftercare, replace the case.</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'mcq',
        q: `"What are the benefits of hydrogen peroxide, and why didn't you choose it for this first-time wearer?"`,
        options: [
          `Benefits: preservative-free (good for allergies and solution sensitivity), broad-spectrum, better against fungi and Acanthamoeba than MPS, no SICS, cleans while it bubbles. Against it for a first-timer: it must neutralise for 6 hours, unneutralised peroxide in the eye stings and damages the epithelium, they need the special case and can't rinse with it, and the case may not be replaced often enough.`,
          `Peroxide is only for RGPs, so it can't be used with soft lenses at all.`,
          `Peroxide is never better than MPS: it has no antimicrobial advantage and is only used because it's cheaper.`,
          `The only downside is the smell; otherwise it's identical to MPS.`,
        ],
        answer: 0,
        why: {
          1: `AOSEPT Plus is approved for soft and RGP lenses.`,
          2: `Peroxide is preservative-free and broader-spectrum; it isn't chosen for price.`,
          3: `The real risk is putting unneutralised peroxide in the eye.`,
        },
        good: `Yes. Benefits and the compliance risk for a first-timer.`,
        bad: `Peroxide: preservative-free, broad-spectrum, no SICS. Risk: unneutralised peroxide (6 h, special case, no rinsing).`,
        model: `<p>AOSEPT Plus with HydraGlyde: 3% H₂O₂, platinum disc, ≥6 h to neutralise. Great for solution sensitivity, allergies, deposits, GPC. The 2023 answer Lily accepted for not giving it: a first-time wearer is more likely to make a neutralisation mistake (rinsing or putting lenses in early), so start with a simple MPS and move to peroxide if sensitivity or deposits appear.</p>`,
      },
      {
        phase: 'Lifestyle', topic: 'lifestyle', type: 'mcq',
        q: `She swims in her Biofinity XR torics. "Why does the lens feel stuck after swimming, and what should she do?"`,
        options: [
          `Pool and fresh water are hypotonic, so the lens takes up water, steepens and tightens. She should wait 15–20 minutes so tears restore it, use saline drops to loosen it, then remove and discard it. Better still: goggles over the lenses, or dailies (but no stock daily covers -3.25 DC) or Rx goggles.`,
          `Pool water is hypertonic, so it pulls water out of the lens, which dehydrates and sticks. She should take it out straight away before it dries.`,
          `Chlorine dissolves the lens surface, so it sticks. Rinse it in tap water to wash the chlorine out.`,
          `It's a sign the lens is too loose. Refit with a flatter base curve.`,
        ],
        answer: 0,
        why: {
          1: `Fresh water is hypotonic, not hypertonic. Pulling it out early can strip the epithelium.`,
          2: `Never rinse in tap water (Acanthamoeba).`,
          3: `Post-swim tightness is osmotic, not a fit problem.`,
        },
        good: `Yes. Hypotonic, wait, saline, discard.`,
        bad: `Pool water is hypotonic → lens tightens. Wait 15–20 min, saline, remove carefully, discard.`,
        model: `<p>Hypotonic water → lens absorbs water and steepens → tight, adherent lens. Removing it immediately can tear the epithelium. Wait, saline, remove with clean dry hands. With a reusable lens, it should be thrown away after water contact. Because her cyls are XR-only, the realistic safe options are Rx goggles or a reduced-cyl daily (see the high-cyl swimmer cases).</p>`,
      },
      {
        phase: 'Extended wear', topic: 'ew', type: 'multi',
        q: `"How do you decide if a patient is suitable for EW?" Select everything you'd check.`,
        options: [
          `A history of successful, complication-free daily wear`,
          `Healthy eyes: no dry eye, blepharitis, allergic conjunctivitis or previous MK`,
          `General health: not immunocompromised, no systemic or topical steroids, diabetes well controlled; non-smoker`,
          `Good hygiene, understands the risk, can get to an emergency appointment quickly`,
          `Not doing regular water sports in the lenses`,
          `A high Rx, because only high Rxs are approved for EW`,
        ],
        answers: [0, 1, 2, 3, 4],
        why: { 5: `Approval is by lens, not Rx. EW candidates can have any Rx the lens comes in.` },
        good: `Yes. History, eyes, general health, hygiene and access to care.`,
        bad: `Check daily-wear history, ocular health, general health (immunity, steroids, smoking), hygiene, access to care, water exposure.`,
        model: `<p>Smoking and immunosuppression raise MK risk in EW. Start with a trial of a few nights at home before any trip.</p>
<p><b>Reviews</b>: the morning after the first night (ideally soon after waking), 1 week, 1 month, then every 3 months, sooner than daily wear. For one-off EW (a camping trip), review after it. Teach RSVP and to take lenses out immediately if the eye is red, painful, sensitive to light or blurry.</p>
<p><b>"If a lens is approved for EW, can they sleep in it?"</b> Approved means tested safe enough, not risk-free: MK risk is still several times daily wear, so still advise lenses out overnight whenever possible.</p>`,
      },
      {
        phase: 'Extended wear', topic: 'ew', type: 'mcq',
        q: `"Why are you still worried about hypoxia with EW in a lens that's approved for it?"`,
        options: [
          `With the eyes closed the cornea only gets about 8% oxygen from the palpebral conjunctiva instead of 21% from air, and the tear pump stops. Even a high-Dk lens then gives the cornea less than it needs overnight (Harvitt–Bonanno ~125 for no stromal anoxia), and this +5.75 toric is far thicker than the -3.00 lens Dk/t is quoted for. So expect overnight oedema, microcysts and limbal redness, and watch for CLARE.`,
          `I'm not: an approved lens has enough oxygen for any eye overnight, so hypoxia can't happen.`,
          `Only hydrogel lenses cause hypoxia; silicone hydrogels can't, whatever the thickness.`,
          `Hypoxia only happens in daytime wear, because blinking pumps tears out from under the lens.`,
        ],
        answer: 0,
        why: {
          1: `Approval is based on average lenses and eyes; a thick high-plus toric gives far less than the headline Dk/t.`,
          2: `SiHy reduces hypoxia; a thick SiHy toric can still cause it, especially overnight.`,
          3: `Backwards: overnight (closed eye) is when hypoxia is worst.`,
        },
        good: `Yes. Closed eye oxygen plus a thick lens.`,
        bad: `Closed eye: ~8% oxygen, no tear pump; this lens is much thicker than the -3.00 reference. Hypoxia is still likely.`,
        model: `<p>Holden–Mertz: Dk/t 24 to avoid daytime oedema, 87 overnight (to limit overnight swelling to the normal 4%). Harvitt–Bonanno: 35 open eye, 125 closed eye to avoid stromal anoxia. Overnight, the cornea swells about 3–4% even with no lens; a lens adds to it. Signs to watch at reviews: striae, folds, microcysts, limbal hyperaemia, neovascularisation, endothelial blebs and polymegethism.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ HIGH PLUS SiHy
  {
    id: 'y23-sihy-plus', cat: 'soft', source: '2023 · SiHy day', title: 'High plus, -4 DC LE: SiHy questions',
    theme: 'SiHy lenses and complications · modulus · SEAL and CLPC · fit · LARS at 5 o\'clock · DD swimming compromise · hiking',
    patient: '35 y/o personal trainer. Wears specs, wants contacts for training and a two-week hiking trip with no clean water. Swims competitively and needs his eyes open in the water. Healthy.',
    spec: { R: [6.0, -2.0, 12], L: [5.0, -4.0, 10] },
    steps: [
      {
        phase: 'Materials', topic: 'materials', type: 'mcq',
        q: `"Name some silicone hydrogel lenses, and complications specific to silicone hydrogels."`,
        options: [
          `MyDay, Dailies Total1, Acuvue Oasys (1-Day and 2-week), Biofinity, Air Optix Night & Day. SiHy-linked problems are mostly mechanical, from the stiffer material: SEAL, mechanical CLPC (local, at the lens edge), mucin balls, edge fluting or standoff, plus lipid deposits and solution-induced staining with some MPS.`,
          `Proclear, Acuvue Moist and Biotrue ONEday are SiHys. SiHy complications are mainly hypoxic: neovascularisation, microcysts and stromal oedema.`,
          `All lenses since 2010 are SiHy, so there are no SiHy-specific complications.`,
          `MyDay and Biofinity. SiHy lenses cause more MK than hydrogels in daily wear because silicone attracts bacteria.`,
        ],
        answer: 0,
        why: {
          1: `Those three are hydrogels, and SiHy lenses reduced hypoxic signs.`,
          2: `Hydrogels are still common (Proclear, Biotrue ONEday, Acuvue Moist), and SiHys have their own mechanical problems.`,
          3: `SiHy didn't reduce MK, but it didn't clearly raise daily-wear MK either: behaviour (hygiene, water, overnight wear) drives it.`,
        },
        good: `Yes. Mechanical complications from higher modulus.`,
        bad: `SiHy: MyDay, DT1, Oasys, Biofinity, AO N&D. SiHy-linked: SEAL, mechanical CLPC, mucin balls, fluting, lipid deposits, SICS.`,
        model: `<p>SiHy lenses fixed most hypoxic complications, but their stiffness (modulus) brings mechanical ones, and silicone is hydrophobic so lipids deposit. MK rates didn't drop with SiHy (Stapleton 2008): MK risk is driven by overnight wear, case hygiene and water.</p>
<p><b>Why are most lenses prescribed today SiHy?</b> Much higher Dk/t, fewer hypoxic signs, lower water content (less dehydration, better for some dry eyes) and good wettability in later generations.</p>`,
      },
      {
        phase: 'Materials', topic: 'materials', type: 'mcq',
        q: `"What are the pros and cons of a high modulus? Which soft lens has the highest?" (One student said high modulus was more comfortable, and "she just went quiet".)`,
        options: [
          `Higher modulus = stiffer. Pros: easier handling, holds its shape, resists flexure so it masks a little corneal irregularity, durable. Cons: less comfortable, more lid interaction, so SEAL, CLPC, mucin balls, fluting. Air Optix Night & Day is highest at about 1.4 MPa; Biofinity is 0.75 and MyDay about 0.4.`,
          `Higher modulus means softer and more comfortable. MyDay has the highest modulus at about 0.4 MPa.`,
          `Modulus only affects oxygen. Biofinity has the highest at 1.5 MPa.`,
          `High modulus lenses are always better because they're more durable and give sharper vision, with no downsides.`,
        ],
        answer: 0,
        why: {
          1: `Backwards. Modulus is stiffness: higher is LESS comfortable. MyDay is among the LOWEST.`,
          2: `Modulus is mechanical, not oxygen. Biofinity is 0.75; AO N&D (~1.4) is the highest common soft lens.`,
          3: `The mechanical complications are the downside she's fishing for.`,
        },
        good: `Yes. Stiff = handling, but mechanical complications.`,
        bad: `Modulus = stiffness. High: easy handling, but SEAL, CLPC, mucin balls, discomfort. Highest: AO N&D ~1.4 MPa.`,
        model: `<p>Typical modulus (MPa): MyDay 0.4, Biofinity 0.75, Oasys 0.7, DT1 0.7 (core; surface gel far softer), PureVision about 1.1, Air Optix Night & Day about 1.4. Hydrogels are about 0.3–0.5.</p>
<p><b>What hydrogels do better than SiHy</b> (a 2023 opener): lower modulus (comfort, fewer mechanical complications), naturally wettable with fewer lipid deposits, cheaper, more custom parameters; Proclear's phosphorylcholine resists dehydration.</p>`,
      },
      {
        phase: 'Complications', topic: 'complications', type: 'mcq',
        q: `"What is SEAL, what causes it, and how do you manage it? And what causes CLPC?"`,
        options: [
          `SEAL: a superior arcuate epithelial split 2–3 mm inside the limbus, under the upper lid; the stiff lens doesn't flex to the superior cornea and the lid presses it in, causing shear. Mx: stop wear until healed, lubricants, prophylactic antibiotic, refit lower modulus or a different design. CLPC: mechanical (lens edge rubbing the tarsus) and immunological (denatured protein deposits on the lens). Mx: stop wear, mast cell stabiliser, dailies, lower modulus, better cleaning.`,
          `SEAL: an infection of the superior cornea from contaminated solution; treat with steroids. CLPC: a viral conjunctivitis caught from the lens case.`,
          `SEAL is the RGP version of 3 and 9 staining at 12 o'clock; it's caused by poor blinking. CLPC is caused only by hypoxia.`,
          `SEAL: an inferior arc of staining from a dry lens. CLPC: an allergy to silicone itself, so only hydrogel wearers can get papillae.`,
        ],
        answer: 0,
        why: {
          1: `Both are non-infectious. Steroids on an epithelial defect risk infection.`,
          2: `SEAL is a soft (mostly SiHy) mechanical lesion, and CLPC isn't hypoxic.`,
          3: `SEAL is superior, under the lid. CLPC happens with any lens, more with older, deposited ones.`,
        },
        good: `Yes. Mechanical shear, and mechanical plus deposit-driven CLPC.`,
        bad: `SEAL: superior split from a stiff lens and lid pressure. CLPC: mechanical + immunological (deposits).`,
        model: `<p><b>SEAL</b>: usually asymptomatic, found on fluorescein, between 10 and 2 o'clock. Risk: high modulus, steep fit, tight lid. Mx: cease wear, lubricants, chloramphenicol prophylaxis until healed, then refit (lower modulus such as a hydrogel or MyDay, different curve).</p>
<p><b>CLPC</b>: itch, mucus, lens moving up, reduced tolerance; evert the upper lid: papillae (local near the lens edge = mechanical; general = immunological). Mx: stop wear 1–4 weeks, mast cell stabiliser or anti-allergy drops (steroid if severe, specialist), refit to dailies, lower modulus, peroxide or protein removal, shorter wear.</p>`,
      },
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: `"Convert to a CL Rx." Biofinity toric is 10° axes up to -2.25 DC; Biofinity XR toric covers -2.75 to -5.75 in 0.50 D steps with 5° axes.`,
        accept: { R: { sph: [6.5], cyl: [-2.25], axis: [10] }, L: { sph: [5.25], cyl: [-4.25], axis: [10] } },
        good: `Correct. +6.50/-2.25 x10 and +5.25/-4.25 x10.`,
        bad: `RE: +6.00 → +6.47, +4.00 → +4.20: +6.47/-2.26 → +6.50/-2.25 x10. LE: +5.00 → +5.32, +1.00 → +1.01: +5.32/-4.31 → +5.25/-4.25 x10.`,
        model: `<p><b>RE</b>: +6.00 → +6.47; +4.00 → +4.20. Exact +6.47/-2.26 x12 → <b>+6.50/-2.25 x10</b> (12 rounds to 10, and that's also the nasal-torque direction for an RE).</p>
<p><b>LE</b>: +5.00 → +5.32; +1.00 → +1.01. Exact +5.32/-4.31 x10 → <b>+5.25/-4.25 x10</b>.</p>
<p>Lens: RE <b>Biofinity toric</b> (above +6.00 it goes in 0.50 steps, so +6.50 is made), LE <b>Biofinity XR toric</b>. Or XR for both. Biofinity (SiHy, Dk/t 116) over Proclear toric XR (hydrogel): thick plus lenses need the oxygen. Different modalities in each eye are a bad idea: keep both monthly.</p>`,
      },
      {
        phase: 'Fit', topic: 'fitting', type: 'mcq',
        q: `"What are you looking for in the fit, and why do you want limbal coverage, movement and centration?"`,
        options: [
          `Coverage about 1 mm past the limbus in all gazes (protects limbal stem cells from edge trauma, avoids desiccation and hypoxic stress at the limbus); movement 0.2–0.5 mm on blink (tear exchange flushes debris and brings oxygen; none = tight); centration (you look through the optic zone, essential for a toric); plus tightness (push-up 40–60%), rotation and stability, wettability, VA and comfort.`,
          `Only comfort and VA matter; if both are good the fit is fine, because a tight lens is always uncomfortable.`,
          `No movement at all, because movement blurs a toric, and the lens should stop 1 mm short of the limbus so it doesn't touch the stem cells.`,
          `Movement of at least 2 mm so tears flush the lens, and centration doesn't matter for a toric because the stabilisation design corrects for it.`,
        ],
        answer: 0,
        why: {
          1: `A tight lens can feel perfectly comfortable at first, which is why you check movement and push-up.`,
          2: `A lens with no movement is tight (no tear exchange), and stopping short of the limbus puts the edge on it.`,
          3: `2 mm is far too loose, and a decentred toric gives poor vision.`,
        },
        good: `Yes. Each characteristic and why it matters.`,
        bad: `Coverage (limbus protection), movement 0.2–0.5 mm (tear exchange), centration (optics), plus push-up, rotation, wettability, VA, comfort.`,
        model: `<p>Too tight: little movement, conjunctival indentation, vision clear just after a blink then blurring, limbal redness. Too loose: excess movement, decentration, edge standoff, vision blurred straight after a blink then clearing, discomfort.</p>`,
      },
      {
        phase: 'Toric stability', topic: 'fitting', type: 'mcq',
        q: `RE: the Biofinity toric marking settles at 5 o'clock. "What do you order? Where will the marking be on the new lens?" (Each clock hour is 30°.)`,
        options: [
          `5 o'clock is 30° to my right of 6: right subtract, x10 − 30 = x160. Order +6.50/-2.25 x160. Expect the marking at about 5 o'clock again; and with a rotation this big, check it's stable after blinks and consider whether the fit or design is right.`,
          `5 o'clock is 30° to my left: add, x40. The new lens will sit straight at 6 o'clock.`,
          `5 o'clock is 1 hour = 15°: subtract, x175 (rounded to x180).`,
          `Rotation over 20° can't be compensated, so refit the patient in RGPs.`,
        ],
        answer: 0,
        why: {
          1: `From the examiner's view 5 o'clock is to the right of 6. And the new lens rotates the same.`,
          2: `One clock hour is 30° (360/12).`,
          3: `Stable rotation of any amount can be compensated; large rotation just deserves a closer look at stability and fit.`,
        },
        good: `Yes. Right subtract 30, and the marking stays at 5.`,
        bad: `Clock hour = 30°. 5 o'clock is to your right → subtract: x10 → x160. Marking still at 5.`,
        model: `<p>x10 − 30 = −20 → <b>x160</b> (from the spectacle axis: x12 − 30 = x162, so x160 in 10° steps). Marking sits at 5 o'clock on the new lens. Lily's follow-up: "would it still rotate that much?" Usually the same lens rotates about the same, but a 30° rotation is large: check stability over several blinks and gazes, and if it's variable, change design.</p>`,
      },
      {
        phase: 'Lifestyle', topic: 'lifestyle', type: 'mcq',
        q: `He swims competitively with his eyes open. "Would you give him dailies? Which lens and what Rx?" MyDay toric: up to +8.00 (0.50 steps above +6.00), -0.75 to -2.25 DC, 10° axes.`,
        options: [
          `Yes: MyDay toric, warning that the LE will be a compromise. RE +6.50/-2.25 x10 as is. LE: give the highest cyl (-2.25) and keep the SE: +5.32/-4.31 has SE +3.17, so +3.17 + 1.13 = +4.29 → +4.25/-2.25 x10. About -2.00 DC is left uncorrected, so LE vision will be reduced; fine for swimming, and he wears the Biofinity lenses otherwise. Goggles over the lenses.`,
          `Yes: MyDay toric RE +6.50/-2.25 x10, LE +5.25/-2.25 x10 (just drop the extra cyl and keep the sphere).`,
          `No dailies exist in plus powers, so he has to swim in his monthlies and soak them in Opti-Free afterwards.`,
          `MyDay sphere at the spherical equivalent: R +5.25, L +3.25. A sphere is fine because cyl doesn't matter under water.`,
        ],
        answer: 0,
        why: {
          1: `Dropping cyl without moving the sphere shifts the SE: the LE would be about +1.00 D too plus.`,
          2: `MyDay toric goes to +8.00, and soaking doesn't make a swum-in monthly safe.`,
          3: `SE spheres leave 2.25 and 4.3 D of cyl: far worse than a toric with the cyl capped at -2.25.`,
        },
        good: `Yes. Cap the cyl and keep the SE.`,
        bad: `Cap the LE cyl at -2.25 and move the sphere by half the cyl you drop: +4.25/-2.25 x10.`,
        model: `<p>RE fits MyDay toric exactly (+6.50 is in the 0.50 D range). LE: you drop 2.06 D of cyl, so add half (≈ -1.00) to the sphere: <b>+4.25/-2.25 x10</b>. Residual about -2.00 DC → VA maybe 6/12–6/18 in that eye: explain it to him.</p>
<p>Lily's 2023 follow-ups: "Do we normally give different modalities in each eye?" No: if dailies, both dailies. "What over-refraction would you expect?" With SE kept, close to plano sphere; the blur is the residual cyl. Fit checks: VA, movement, centration, tightness, coverage, and especially the LE marking because the cyl is under-corrected.</p>`,
      },
      {
        phase: 'Lifestyle', topic: 'ew', type: 'mcq',
        q: `"He's hiking for two weeks with no clean water. What lens would you recommend, and what would you tell him?"`,
        options: [
          `Ask more first: duration, water access, health, past EW. Options: specs; dailies with alcohol hand sanitiser and dry hands; or extended wear in a high-Dk SiHy approved for it so he doesn't handle lenses, trialled at home first. Tell him: spare specs and spare lenses, lubricants, no water on lenses, lenses out and specs on if the eye is red, painful, light-sensitive or blurred, and come back after the trip.`,
          `Monthlies with a travel bottle of MPS, rinsing them in stream water when needed.`,
          `EW lenses for the full two weeks without question: they're approved, so there's no added risk on a hike.`,
          `No lenses at all: contact lenses can't be worn outdoors.`,
        ],
        answer: 0,
        why: {
          1: `Never stream or tap water on lenses (Acanthamoeba).`,
          2: `EW still carries several times the MK risk, and he'll be far from care. Trial first and teach the red flags.`,
          3: `Lenses can be worn; the plan just has to avoid handling them with dirty hands and water.`,
        },
        good: `Yes. Options, a home trial, and clear red flags.`,
        bad: `Gather more history, then specs, DD + sanitiser, or EW in a high-Dk SiHy (trial at home first). Spare specs, red flags, review after.`,
        model: `<p>What a 2023 student got credit for: asking about water access, trip length, allergies and meds, ocular history before choosing. EW lenses: Air Optix Night & Day Aqua (sphere only), Air Optix plus HydraGlyde (6 nights; toric to -2.25 DC). Biofinity XR toric was approved for 29 nights in 2023; in Australia it's now 6 nights. <b>Extra precautions for EW</b>: check for steroids (topical or systemic), dry eye (HRT, contraceptive pill, antidepressants), systemic disease (Sjögren's, immunocompromise), hygiene, occupation (dusty work).</p>`,
      },
      {
        phase: 'RGP option', topic: 'rgp', type: 'mcq',
        q: `"Would you give him RGPs? Which design, which material, and what properties matter besides Dk?"`,
        options: [
          `It's an option for vision, but not for a swimmer and trainer: they can dislodge in sport and water. If he wanted them: check topography first; likely a bitoric if the LE has high corneal cyl. Material: fluorosilicone acrylate such as Boston XO (Dk 100) or XO2 (141). Besides Dk: wettability (contact angle), hardness and scratch resistance, flexure resistance and stability, refractive index, specific gravity, UV blocking.`,
          `Yes, always: RGPs are the best lens for swimming because they don't absorb water. Any spherical RGP will correct his cyl.`,
          `No: RGPs can't be made in plus powers.`,
          `Yes, in PMMA, because it's the most durable material for sport.`,
        ],
        answer: 0,
        why: {
          1: `RGPs dislodge more easily in water and contact sport. A spherical RGP only masks corneal cyl, not residual cyl.`,
          2: `RGPs are made in any power, including high plus (often lenticulated).`,
          3: `PMMA has no oxygen permeability.`,
        },
        good: `Yes. Possible for vision, not ideal for his sport.`,
        bad: `RGP: good vision but dislodges in water and sport. Topography decides the design. Name a FSA material and the properties beyond Dk.`,
        model: `<p><b>Which do we use more, XO or XO2?</b> XO is the long-standing workhorse; XO2 has higher Dk (good for overnight and thick lenses) but is softer, so more scratching and flexure.</p>
<p><b>Wettability</b>: lab: contact (wetting) angle, smaller = more wettable (sessile drop or captive bubble). Clinic: how the tear film spreads over the lens and its break-up time at the slit lamp.</p>
<p><b>Induced astigmatism</b> with a BST ≈ 0.5 × ΔK of the back surface; SPE and CPE bitorics correct it on the front surface, which is why bitorics usually beat BSTs.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ HIGH MYOPIC CYL, 7 O'CLOCK
  {
    id: 'y23-myope-hicyl', cat: 'soft', source: '2023 · High cyl', title: 'Myope with -5.00 DC LE',
    theme: 'XR axes and rounding · rotation to 7 o\'clock · DD for swimming · hypoxia in thick torics · Aldox vs peroxide · RGP care',
    patient: '30 y/o swim coach, spec wearer, wants contacts for poolside and in-water coaching. Healthy.',
    spec: { R: [-4.5, -2.5, 25], L: [-3.0, -5.0, 12] },
    steps: [
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: `"Convert to a CL Rx you can order." Biofinity toric: to -2.25 DC, 10° axes. Biofinity XR toric: -2.75 to -5.75 in 0.50 D steps, 5° axes.`,
        accept: { R: { sph: [-4.25], cyl: [-2.25], axis: [20, 25] }, L: { sph: [-3.0], cyl: [-4.25], axis: [10, 15] } },
        good: `Correct. And you didn't order -4.50 DC, which isn't made.`,
        bad: `RE: -4.50 → -4.27, -7.00 → -6.46: -4.27/-2.19 → -4.25/-2.25. LE: -3.00 → -2.90, -8.00 → -7.30: -2.90/-4.40 → -3.00/-4.25 (or -2.75/-4.75). XR cyls go -4.25, -4.75: no -4.50.`,
        model: `<p><b>RE</b>: -4.50 → -4.27; -7.00 → -6.46. Exact -4.27/-2.19 x25 → <b>-4.25/-2.25</b>. Axis: Biofinity toric has 10° steps, so x25 → <b>x20</b> (RE: round down to pre-compensate nasal rotation), or Biofinity XR toric x25.</p>
<p><b>LE</b>: -3.00 → -2.90; -8.00 → -7.30. Exact -2.90/-4.40 x12, SE -5.10 → <b>-3.00/-4.25</b> (SE -5.13) or -2.75/-4.75 (SE -5.13). XR, 5° steps: x10, or <b>x15</b> if you pre-compensate nasal rotation (LE: round up).</p>
<p>The 2023 student who ordered -4.50 DC and "x25 in Biofinity" got caught twice: -4.50 isn't an XR cyl, and Biofinity toric axes are 10° steps.</p>`,
      },
      {
        phase: 'Toric stability', topic: 'fitting', type: 'mcq',
        q: `Both lenses settle at 7 o'clock. "What do you order, and where do you expect the marking on the new lenses?"`,
        options: [
          `7 o'clock is 30° to my left: left add 30. RE x25 + 30 = x55 (XR) or x50 in Biofinity toric; LE x12 + 30 = x42 → XR x40 or x45. The new lenses will still sit at 7 o'clock, which is now correct.`,
          `7 o'clock is 30° to my right: subtract 30. RE x175, LE x160. The new lenses will sit at 6 o'clock.`,
          `7 o'clock is 30° to my left: add 30, and the new lenses will sit at 6 o'clock because the rotation is now cancelled.`,
          `7 o'clock means 7° of rotation: add 7. RE x30, LE x20.`,
        ],
        answer: 0,
        why: {
          1: `7 o'clock is to the LEFT of 6 as you look at the patient.`,
          2: `Right axes, wrong expectation: the new lens rotates to 7 o'clock again.`,
          3: `Each clock hour is 30°, not 1°.`,
        },
        good: `Yes. Add 30, and expect 7 o'clock again.`,
        bad: `Clock hour = 30°; 7 o'clock is to your left → add. RE x55/x50, LE x40/x45. The marking stays at 7.`,
        model: `<p>7 o'clock as you look at the patient is to your left of 6: <b>add 30°</b> to both. RE: temporal rotation; LE: nasal rotation. Pick the nearest axis made in the lens you're ordering.</p>
<p>She "kept clarifying" where the new marking would be. Answer: same place (7 o'clock), because the same lens rotates the same; you've built that rotation into the axis.</p>`,
      },
      {
        phase: 'Lifestyle', topic: 'lifestyle', type: 'mcq',
        q: `"He wants to swim in them. Monthly for vision, or daily for health: pick one. Which DD and what Rx?"`,
        options: [
          `Daily, for health. MyDay toric with cyl capped at -2.25 and SE kept: RE -4.25/-2.25 (fits as is); LE SE -5.10 + 1.13 = -3.97 → -4.00/-2.25. Axes allowing for the 7 o'clock rotation, then re-checked on the eye. Warn the LE will be blurrier (about -2.00 DC uncorrected); fine for coaching in the pool.`,
          `Monthly, because vision matters more than infection risk, and Opti-Free PureMoist after each swim makes it safe.`,
          `Daily: MyDay toric R -4.25/-2.25, L -3.00/-2.25 (keep the sphere and drop the extra cyl).`,
          `Daily sphere at the SE: R -5.25, L -5.00, because toric dailies don't come in minus powers.`,
        ],
        answer: 0,
        why: {
          1: `No MPS makes a swum-in lens safe (cysts). Lily pushed: "so are you more comfortable with this patient in dailies?" Yes.`,
          2: `Keeping the sphere makes the LE about 1.00 D under-minussed. Move half the dropped cyl into the sphere.`,
          3: `MyDay toric goes to -10.00; a sphere would leave 2.25 and 4.4 D of cyl.`,
        },
        good: `Yes. Daily, cyl capped, SE kept.`,
        bad: `Daily for health. LE: cap cyl at -2.25, move half the dropped cyl into the sphere: -4.00/-2.25.`,
        model: `<p>LE exact -2.90/-4.40, SE -5.10. With -2.25 DC: sphere = -5.10 + 1.125 = <b>-3.97 → -4.00</b>.</p>
<p>Axes: a different lens design can rotate differently, so trial first and apply LARS to what you see on the MyDay, rather than assuming the Biofinity rotation carries over.</p>`,
      },
      {
        phase: 'Complications', topic: 'complications', type: 'mcq',
        q: `"With this Rx in monthlies, what problems do you expect? Why are you worried about hypoxia in this patient?"`,
        options: [
          `A -4.25 DC toric is thick, especially in the ballast area and along the steep meridian's edges, so oxygen is lower than the headline Dk/t: microcysts, oedema, limbal redness. Also deposits and inflammatory reactions with reused lenses (CLPC, CLPU, infiltrates), solution sensitivity, unstable vision if the toric rotates, and Acanthamoeba with water.`,
          `No problems: SiHy lenses can't cause hypoxia and monthlies don't deposit if cleaned.`,
          `Only lens loss, because high cyl lenses fall out more often.`,
          `CLARE is the main risk in daily wear, because thick lenses trap bacteria every night.`,
        ],
        answer: 0,
        why: {
          1: `Thick torics can still cause hypoxic signs, and every reused lens deposits.`,
          2: `Lens loss isn't the issue; physiology and deposits are.`,
          3: `CLARE is an overnight (EW) reaction. In daily wear, think deposits, CLPC, CLPU.`,
        },
        good: `Yes. Thickness, deposits, rotation, water.`,
        bad: `Thick high-cyl toric → lower real Dk/t (hypoxia). Reused lens → deposits, CLPC, CLPU. Plus rotation blur and water.`,
        model: `<p>Signs of hypoxia (she asked every time): epithelial microcysts and vacuoles, stromal oedema with striae (~5%) and folds (~8%), limbal hyperaemia → neovascularisation, endothelial blebs and polymegethism. Why Biofinity over Proclear here: SiHy Dk/t (116 vs about 40) in a thick lens.</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'mcq',
        q: `"Does hydrogen peroxide give complete Acanthamoeba coverage? Does it kill cysts?"`,
        options: [
          `Not completely. 3% peroxide kills trophozoites, but cysts need prolonged exposure at full strength (two-step systems, several hours). One-step platinum-disc systems like AOSEPT Plus neutralise within minutes, so cyst kill is unreliable. Peroxide still beats most MPS, but nothing makes a swum-in lens safe.`,
          `Yes: any peroxide system kills 100% of trophozoites and cysts within 10 minutes.`,
          `No: peroxide has no effect on Acanthamoeba at all; only MPS with Polyquad work.`,
          `Yes, but only if you rinse the lens in tap water afterwards to wash the dead cysts away.`,
        ],
        answer: 0,
        why: {
          1: `Cysts are highly resistant; one-step systems don't hold 3% long enough.`,
          2: `Peroxide kills trophozoites; Polyquad is antibacterial, not the anti-amoebic agent.`,
          3: `Tap water is the classic source of Acanthamoeba.`,
        },
        good: `Yes. Trophozoites yes, cysts unreliable.`,
        bad: `Peroxide kills trophozoites. Cysts need hours at 3% (two-step); one-step neutralises too fast.`,
        model: `<p><b>Life cycle</b>: active trophozoites (feed, invade) and dormant double-walled cysts (resist disinfectants, heat, drying; can re-activate). Opti-Free's Aldox works on trophozoites after ≥6 h, not mature cysts. No MPS reliably kills cysts.</p>`,
      },
      {
        phase: 'RGP option', topic: 'rgp', type: 'mcq',
        q: `"Is he suitable for RGPs? Which type? How do you clean them, and can you use soft lens solutions on RGPs?"`,
        options: [
          `Possibly, for the best vision: likely a bitoric (rare for refractive cyl to be 1.2–1.4 × corneal, which a BST needs); topography decides. Not for in-water coaching. Care: RGP MPS (Menicare Plus, Boston Simplus) or two-bottle Boston Advance, or AOSEPT Plus (approved for both). Don't swap soft MPS and RGP solutions unless the label covers both: RGP preservatives concentrate in soft lenses (toxicity) and soft MPS lack RGP cleaning and conditioning.`,
          `Yes: a spherical RGP. Clean it with any soft lens MPS because rigid lenses can't absorb anything.`,
          `No, RGPs are only for keratoconus. Soft solutions are fine on RGPs and vice versa.`,
          `Yes, a BST, because any cyl over 2 D needs a BST. Clean with tap water because RGPs don't hold microbes.`,
        ],
        answer: 0,
        why: {
          1: `A spherical RGP doesn't correct residual cyl or fit a highly toric cornea. Solutions are formulated for one lens type.`,
          2: `RGPs suit high regular cyl too; and solutions aren't interchangeable.`,
          3: `BST only fits a specific refractive:corneal ratio. Never tap water.`,
        },
        good: `Yes. Bitoric, and the right care system for the lens type.`,
        bad: `Bitoric (topography first). RGP solutions are RGP-only; AOSEPT Plus works for both.`,
        model: `<p><b>Wettability measurement</b> (also asked): clinically at the slit lamp (tear film spread and break-up over the lens, dry spots); lab: contact angle.</p>
<p><b>DD vs monthly complications</b>: dailies have fewer deposits, less CLPC, CLPU and solution reactions, no case contamination, and lower MK severity; monthlies add deposits, solution toxicity and case-related infection.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ HIGH PLUS CYL, 5 O'CLOCK, MICROCYSTS
  {
    id: 'y23-plus-hicyl', cat: 'soft', source: '2023 · High cyl', title: 'Hyperope with -3 DC, sleeps in lenses',
    theme: 'XR toric · LARS at 5 o\'clock · when RGP first · SPE vs CPE · microcysts · oedema thresholds · RGP properties',
    patient: '29 y/o nurse on rotating shifts. Spec wearer, wants contacts and asks about sleeping in them after night shifts. Healthy.',
    spec: { R: [4.5, -2.5, 25], L: [6.0, -3.0, 120] },
    steps: [
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: `"Convert to a CL Rx, and would you use that Rx exactly?" XR cyls -2.75 to -5.75 in 0.50 steps, 5° axes; above +6.00, 0.50 D sphere steps.`,
        accept: { R: { sph: [4.75], cyl: [-2.75], axis: [25] }, L: { sph: [6.5], cyl: [-3.25], axis: [120] } },
        good: `Correct. And you rounded the LE to a cyl that's actually made.`,
        bad: `RE: +4.50 → +4.76, +2.00 → +2.05: +4.76/-2.71 → +4.75/-2.75 x25. LE: +6.00 → +6.47, +3.00 → +3.11: +6.47/-3.35 → +6.50/-3.25 x120.`,
        model: `<p><b>RE</b>: +4.50 → +4.76; +2.00 → +2.05. Exact +4.76/-2.71 x25 → <b>+4.75/-2.75 x25</b>.</p>
<p><b>LE</b>: +6.00 → +6.47; +3.00 → +3.11. Exact +6.47/-3.35 x120, SE +4.79 → <b>+6.50/-3.25 x120</b> (SE +4.88). -3.50 isn't an XR cyl.</p>
<p>Lens: <b>Biofinity XR toric</b> both eyes. Dk/t 116 at -3.00 D: much less in a +6.50/-3.25.</p>`,
      },
      {
        phase: 'Toric stability', topic: 'fitting', type: 'mcq',
        q: `Both markings settle at 5 o'clock. "What do you order?"`,
        options: [
          `5 o'clock is 30° to my right: subtract 30. RE x25 → x175 (25 − 30 = −5 = 175); LE x120 → x90. Markings stay at 5 o'clock on the new lenses.`,
          `5 o'clock is to my left: add 30. RE x55, LE x150.`,
          `Subtract 30: RE x−5, which can't be ordered, so the RE needs an RGP.`,
          `Subtract 15 (half an hour each side): RE x10, LE x105.`,
        ],
        answer: 0,
        why: {
          1: `5 o'clock is to the right of 6 as you look at the patient.`,
          2: `Negative axes wrap round: −5 is x175.`,
          3: `One clock hour is 30°.`,
        },
        good: `Yes. And x−5 becomes x175.`,
        bad: `Right subtract 30. Axes wrap at 180: 25 − 30 = 175.`,
        model: `<p>RE <b>+4.75/-2.75 x175</b>, LE <b>+6.50/-3.25 x90</b>. 2023 students who answered "R x55, L x150" had the direction backwards (that's for 7 o'clock).</p>
<p>"How do toric lenses stabilise on the cornea?" Prism ballast, peri-ballast (Biofinity), dynamic double slab-off (Oasys), blink stabilisation: the lids squeeze the thick zones into position (watermelon seed principle).</p>`,
      },
      {
        phase: 'RGP option', topic: 'rgp', type: 'mcq',
        q: `"When would you recommend RGP as a first option? And if this patient's Ks show about the same corneal cyl as the refractive cyl, which RGP?"`,
        options: [
          `RGP first: high or irregular corneal cyl, keratoconus or scars, low sphere with high cyl, soft lens complications (GPC, hypoxia, neovascularisation), or when soft doesn't give good enough vision; work out the residual cyl first. Corneal ≈ refractive (residual ≈ 0) and corneal cyl over 2 D → SPE bitoric: toric back fits the cornea, front cyl cancels the induced cyl, so it behaves like a sphere.`,
          `Never as a first option. If corneal ≈ refractive, a BST, because the induced cyl will correct the residual.`,
          `Only when the patient is over 40. If corneal ≈ refractive, a front-surface toric.`,
          `Whenever cyl is over -0.75 DC. If corneal ≈ refractive, a CPE bitoric because it corrects residual cyl.`,
        ],
        answer: 0,
        why: {
          1: `With no residual cyl, a BST's induced cyl is unwanted.`,
          2: `Age isn't the criterion. FST is for residual cyl on a cornea a spherical back fits.`,
          3: `CPE is for when refractive ≠ corneal (residual cyl present).`,
        },
        good: `Yes. Residual first, then the design.`,
        bad: `Residual = refractive − corneal. None → SPE bitoric. Residual → CPE. Refractive ≈ 1.2–1.4 × corneal → BST.`,
        model: `<p><b>SPE</b> (spherical power effect): front cyl corrects only the induced cyl; rotation doesn't matter. <b>CPE</b> (cylindrical power effect): front cyl corrects induced + residual; must stay put (aligned back surface holds it).</p>
<p>"Why do RGP torics give better vision? How do they align?" Tear lens + toric back aligned to the cornea. Mandell–Moore flattens the BOZRs (steep meridian more) so tears exchange under the lens: the post-lens tear film flushes debris and brings oxygen, and too much alignment means binding.</p>`,
      },
      {
        phase: 'Materials', topic: 'materials', type: 'mcq',
        q: `"What RGP material, and what are some hyper-Dk examples? What else do you look for?"`,
        options: [
          `Fluorosilicone acrylate. Hyper-Dk: Boston XO2 (141), Menicon Z (163), Optimum Extreme (Dk 125); super-Dk Boston XO (100). Also: wettability (wetting angle), hardness and durability, flexure resistance, refractive index, specific gravity, UV blocking.`,
          `Silicone hydrogel; hyper-Dk examples are Biofinity and Air Optix.`,
          `PMMA; hyper-Dk examples are Boston II and IV.`,
          `CAB; there are no hyper-Dk RGP materials, only soft ones.`,
        ],
        answer: 0,
        why: {
          1: `Those are soft lenses.`,
          2: `PMMA has Dk ≈ 0; Boston II/IV are low-Dk silicone acrylates.`,
          3: `CAB is obsolete; hyper-Dk FSAs exist.`,
        },
        good: `Yes. Name an actual hyper-Dk material.`,
        bad: `FSA. Hyper-Dk: Boston XO2 (141), Menicon Z (163). Properties: wettability, hardness, flexure, RI, specific gravity, UV.`,
        model: `<p>Super-Dk is about 100, hyper-Dk above about 125. Higher Dk usually means softer, more scratch-prone, more flexure and warpage: why XO is still the common default. Wettability: smaller contact angle = more wettable.</p>`,
      },
      {
        phase: 'Extended wear', topic: 'ew', type: 'mcq',
        q: `She wants to sleep in them after night shifts. "Higher infection risk if she sleeps in them? Why?" And "how would you see microcysts?"`,
        options: [
          `Yes: closed eye means less oxygen, warmer, stagnant tears, no blink to clear debris, and a thinner, less adherent epithelium, so bacteria bind and invade. Microcysts: high magnification, retro-illumination off the iris; they show reversed illumination (lit on the side away from the light), meaning they're denser than surrounding tissue (cell debris), unlike vacuoles (unreversed, fluid).`,
          `No: closing the eye protects it from bacteria. Microcysts are seen with cobalt blue and fluorescein as bright green dots.`,
          `Only with hydrogels. Microcysts are seen with direct diffuse illumination at low magnification.`,
          `Yes, because lenses dry out overnight. Microcysts are seen with sclerotic scatter as a ring.`,
        ],
        answer: 0,
        why: {
          1: `Closed eye raises risk. Microcysts may stain faintly when they break the surface, but you find them with retro-illumination.`,
          2: `Overnight risk applies to SiHy too; microcysts need high magnification and retro-illumination.`,
          3: `Sclerotic scatter shows central oedema, not microcysts.`,
        },
        good: `Yes. Retro-illumination, reversed illumination.`,
        bad: `Overnight raises risk (closed eye). Microcysts: retro-illumination at high mag; reversed illumination = debris.`,
        model: `<p>Microcysts: small (10–50 µm) irregular dots, usually central/paracentral, of disorganised dead epithelial cells moving toward the surface. A sign of chronic hypoxia (EW, low Dk/t). Lily asked a 2023 student: "What is that?" when they said reversed illumination: they look lit on the opposite side to the background brightness, so they act like a converging lens (higher index).</p>`,
      },
      {
        phase: 'Complications', topic: 'complications', type: 'mcq',
        q: `"How would you manage the microcysts? What do you expect after the refit, and will she have symptoms?"`,
        options: [
          `Higher Dk/t lens, stop EW, cut wear time. Expect a rebound: the count goes up for the first week or so as cells recover, then falls, clearing over about 1–3 months. Usually no symptoms; with large numbers, mild irritation or slight blur.`,
          `Stop lens wear for a day; they disappear overnight once oxygen returns.`,
          `Steroid drops for a month, because microcysts are inflammatory.`,
          `Nothing: they're harmless and will never change.`,
        ],
        answer: 0,
        why: {
          1: `They take weeks to months to clear and often increase first.`,
          2: `They're metabolic (hypoxic), not inflammatory.`,
          3: `They're a marker of chronic hypoxia: act on them.`,
        },
        good: `Yes. Rebound increase, then slow resolution.`,
        bad: `Mx: more oxygen (higher Dk/t, no EW, less wear). Count rises first (rebound), then clears in 1–3 months. Mostly asymptomatic.`,
        model: `<p>"How much oedema before you see striae and folds?" Striae at about 5% (posterior stromal vertical lines), folds at about 8% (Descemet's ridges). "Polymegethism: does it change?" Not much: the endothelium doesn't regenerate, so treat it by preventing more hypoxia.</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'mcq',
        q: `"Name some RGP solutions. Which would you give and why?"`,
        options: [
          `Menicare Plus or Boston Simplus (one-bottle RGP MPS), Boston Advance (two-bottle), or AOSEPT Plus (peroxide, approved for RGPs). I'd give peroxide: preservative-free, no separate rub-and-rinse step, broad-spectrum; plus Menicon Progent every 2 weeks for protein if needed.`,
          `Opti-Free PureMoist, because it's the best soft lens solution so it must be best for RGPs too.`,
          `Saline only: RGPs don't need disinfecting.`,
          `Tap water and a weekly enzyme tablet.`,
        ],
        answer: 0,
        why: {
          1: `Soft MPS aren't formulated or approved for RGPs (conditioning and cleaning).`,
          2: `RGPs carry microbes and need disinfection.`,
          3: `Never tap water.`,
        },
        good: `Yes. RGP-specific solutions or peroxide.`,
        bad: `RGP MPS (Menicare Plus, Simplus), two-bottle Boston Advance, or AOSEPT Plus.`,
        model: `<p>Menicare Plus: one bottle, simple. Boston Advance: abrasive cleaner + preserved conditioning solution (RGP only). AOSEPT Plus: preservative-free. Progent (Menicon): periodic protein remover, every 2 weeks (no more than every 5 days).</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ HIGH PLUS, ONCE A WEEK, TEMPORAL ROTATION
  {
    id: 'y23-plus-weekly', cat: 'rgp', source: '2023 · High cyl', title: 'High plus, part-time wear, -8 DC what-if',
    theme: 'DD for once-a-week wear · cyl cap and over-refraction · temporal rotation · RGP parameters · bitoric BOZR · care',
    patient: '33 y/o hyperope. Wants lenses about once a week for netball, plus the odd swim. Healthy.',
    spec: { R: [4.5, -3.0, 125], L: [6.0, -2.0, 13] },
    steps: [
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: `"Convert to a CL Rx." XR toric: 5° axes; Biofinity toric: 10° axes to -2.25 DC.`,
        accept: { R: { sph: [4.75], cyl: [-3.25], axis: [125] }, L: { sph: [6.5], cyl: [-2.25], axis: [10, 15, 20] } },
        good: `Correct.`,
        bad: `RE: +4.50 → +4.76, +1.50 → +1.53: +4.76/-3.23 → +4.75/-3.25 x125. LE: +6.00 → +6.47, +4.00 → +4.20: +6.47/-2.26 → +6.50/-2.25 x10 (or x15 in XR).`,
        model: `<p><b>RE</b>: +4.50 → +4.76; +1.50 → +1.53. Exact +4.76/-3.23 → <b>+4.75/-3.25 x125</b> (Biofinity XR toric, 5° axes).</p>
<p><b>LE</b>: +6.00 → +6.47; +4.00 → +4.20. Exact +6.47/-2.26 x13 → <b>+6.50/-2.25</b>: Biofinity toric x10 (nearest; some round to x20 to pre-compensate LE nasal rotation), or XR x15.</p>
<p>Biofinity XR toric range: ±20.00, cyl -0.75 to -5.75 (XR cyls -2.75 upward), 5° axes. For low cyl, XR only starts beyond +8.50/-10.50.</p>`,
      },
      {
        phase: 'Pick ONE lens', topic: 'lenschoice', type: 'mcq',
        q: `"She'll only wear them once a week. What lens and Rx?" MyDay toric: to +8.00 (0.50 steps above +6.00), cyl to -2.25, 10° axes.`,
        options: [
          `Dailies: cheaper and safer for occasional wear, nothing to store between uses. MyDay toric: LE +6.50/-2.25 x10 as is; RE cyl capped at -2.25 with SE kept: SE +3.14 + 1.13 = +4.27 → +4.25/-2.25 x120 (x125 rounds down for an RE). Explain the RE will be a little less sharp (about -1.00 DC uncorrected).`,
          `Monthlies, because they're cheaper per wear, kept in solution for the month between uses.`,
          `MyDay toric RE +4.75/-2.25 x120 (keep the sphere), LE +6.50/-2.25 x10.`,
          `MyDay toric isn't made above +6.00, so LE +6.00/-2.25 x10.`,
        ],
        answer: 0,
        why: {
          1: `A monthly worn four times a month costs far more per wear and sits in a case between uses.`,
          2: `Keeping the sphere leaves the RE about +0.50 too plus: move half the dropped 1.00 DC (-0.50) into the sphere.`,
          3: `MyDay toric goes to +8.00 in 0.50 steps above +6.00, so +6.50 is made. (A 2023 student was told +6.00 was the limit; it isn't.)`,
        },
        good: `Yes. Dailies, cyl capped, SE kept.`,
        bad: `Dailies for occasional wear. RE: cap cyl at -2.25 and move -0.50 into the sphere: +4.25/-2.25.`,
        model: `<p><b>Over-refraction question</b> she asked in 2023: "if you put +4.75/-2.25 on the RE, what spherical over-refraction would you expect?" The SE is about +0.50 too plus, so about <b>-0.50 DS</b>, i.e. the lens you should have ordered is +4.25/-2.25.</p>
<p><b>Dailies vs monthlies</b>: fewer infections and inflammatory events (MK, CLPC, CLPU), fewer deposits, no case or solution, thinner lens, easiest for occasional wear.</p>`,
      },
      {
        phase: 'Toric stability', topic: 'fitting', type: 'mcq',
        q: `The Biofinity XR (RE) and Biofinity toric (LE) both rotate 20° temporally. "What's your new order?"`,
        options: [
          `RE temporal is to my left: add, x125 + 20 = x145. LE temporal is to my right: subtract, x10 − 20 = x170 (from the spectacle x13: x173 → x170 in 10° steps, or x175 in XR). Markings still sit 20° temporal.`,
          `Temporal is always "subtract": RE x105, LE x170.`,
          `RE subtract, LE add: RE x105, LE x30.`,
          `Add 20 to both: RE x145, LE x30.`,
        ],
        answer: 0,
        why: {
          1: `Temporal is to your left for the RE and to your right for the LE.`,
          2: `That's the nasal rotation answer.`,
          3: `LE temporal rotation is to your right: subtract.`,
        },
        good: `Yes. Opposite signs for the two eyes.`,
        bad: `Facing the patient: RE temporal = your left = add; LE temporal = your right = subtract. RE x145, LE x170/175.`,
        model: `<p>One 2023 student first added the rotation to the rounded CL axis; Lily prompted them to work from the axis that was on the eye. Same idea: rotation is applied to the axis of the lens you trialled.</p>
<p><b>"When you change from Biofinity to MyDay, will the rotation be the same?"</b> Not necessarily: rotation depends on the design (peri-ballast vs MyDay's Optimised Toric Lens Geometry), thickness profile and fit. Trial the new lens, watch it, then apply LARS to what it does.</p>`,
      },
      {
        phase: 'RGP option', topic: 'rgp', type: 'mcq',
        q: `"What if the cyl was much higher, say +6.00/-8.00? How would that change what you prescribe?"`,
        options: [
          `It's beyond stock soft torics (XR stops at -5.75), so either a custom soft toric (lathe-cut, made to order) or, usually better, an RGP: work out the residual cyl from Ks, then a bitoric (SPE if corneal ≈ refractive, CPE if not). A scleral is another option if the cornea is irregular.`,
          `Biofinity XR toric covers -8.00 DC, so nothing changes.`,
          `Use the spherical equivalent in a sphere lens: +2.00 DS.`,
          `Cyl that high can't be corrected with contact lenses; specs only.`,
        ],
        answer: 0,
        why: {
          1: `XR stops at -5.75.`,
          2: `SE would leave 8 D of cyl uncorrected.`,
          3: `Custom softs and RGPs both correct high cyl.`,
        },
        good: `Yes. Custom soft or RGP bitoric.`,
        bad: `Beyond XR (-5.75): custom soft toric, or more often an RGP bitoric after working out the residual cyl.`,
        model: `<p>Why RGPs are better with high cyl: the tear lens neutralises corneal cyl, the lens holds its shape (no draping), and SPE bitorics aren't rotation-sensitive. If corneal cyl were 3.25 D and refractive -3.25 D: SPE bitoric.</p>`,
      },
      {
        phase: 'RGP design', topic: 'rgp', type: 'mcq',
        q: `"What RGP parameters are there? Monocurve or tricurve? How do you choose the diameter and optic zone?"`,
        options: [
          `BOZR, BOZD, intermediate and peripheral curve radii and widths, total diameter, BVP, centre thickness, material, edge. Tricurve, because the cornea flattens toward the periphery: the outer curves are flatter (larger radii) to give edge lift. TD smaller than HVID (about 9.0–9.8 mm), chosen with palpebral aperture and lid position; BOZD larger than the pupil in dim light (pupil measured with a ruler or pupillometer in low light) to avoid flare.`,
          `Only BOZR and power. Monocurve, because the cornea is spherical. TD larger than HVID so the lens rests on the sclera.`,
          `BOZR and diameter. Tricurve with steeper peripheral curves (smaller radii) so the edge hugs the cornea; BOZD smaller than the pupil.`,
          `Power, water content and modulus. Monocurve; TD equal to the HVID.`,
        ],
        answer: 0,
        why: {
          1: `The cornea is aspheric (flatter peripherally), and a corneal RGP is smaller than the cornea.`,
          2: `Peripheral curves are FLATTER (higher mm values). A BOZD smaller than the pupil gives flare and halos.`,
          3: `Water content and modulus are soft lens properties.`,
        },
        good: `Yes. Full parameter list and the reasons.`,
        bad: `BOZR, BOZD, peripheral curves, TD, BVP, CT, material. Tricurve with flatter periphery. TD < HVID; BOZD > dim-light pupil.`,
        model: `<p>Notation: BOZR:BOZD / ICR:ICD / PCR:TD. Typical start: TD 9.2–9.6 mm, BOZD 7.6–8.0 mm. Answer doc: pupil 5–7 mm → OZD 7.8 mm; palpebral aperture 9–11 mm → LD 9.2 mm. "Would the values go up or down?" Up: flatter curves have larger radii.</p>`,
      },
      {
        phase: 'RGP design', topic: 'rgp', type: 'mcq',
        q: `Corneal cyl 3.00 D, refractive cyl at the cornea -3.25. "How do you choose the back curves for a bitoric, and what tear lens do they form?"`,
        options: [
          `Mandell–Moore for 3.00 D toricity: flat meridian 0.25 D flatter than flat K, steep meridian 0.75 D flatter than steep K. Each meridian's tear lens equals how much flatter it is: -0.25 D and -0.75 D. So add +0.25 and +0.75 to the Rx in those meridians (SAM-FAP).`,
          `Fit both meridians exactly on K, giving a plano tear lens in each, so the BVP equals the Rx.`,
          `Fit both meridians 0.50 D steeper than K, giving +0.50 D tear lenses, so subtract 0.50 from the power.`,
          `Use the flat K for both meridians, giving a spherical back surface.`,
        ],
        answer: 0,
        why: {
          1: `On-K in both meridians aligns too tightly: little tear exchange and risk of binding.`,
          2: `A steep fit traps tears and debris and reduces exchange.`,
          3: `A spherical back on a 3 D toric cornea rocks: that's why you need a toric back.`,
        },
        good: `Yes. Mandell–Moore, then SAM-FAP per meridian.`,
        bad: `Mandell–Moore (3.00 D: 0.25 flatter / 0.75 flatter). Flatter fit → minus tear lens → add plus (FAP).`,
        model: `<p>SAM-FAP: Steeper Add Minus, Flatter Add Plus. 0.05 mm ≈ 0.25 D around 7.8 mm. The lab then makes the front surface to give the right BVP in each meridian, which also cancels the induced cyl.</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'multi',
        q: `"How should she clean a soft monthly, and look after the case?" Select all that are right.`,
        options: [
          `Rub each side with fresh solution for a few seconds, then rinse: rubbing removes most deposits and microbes mechanically`,
          `Store in fresh solution every night; never top up or reuse solution`,
          `Empty the case, rinse with solution (never tap water), and air-dry it upside down with lids off`,
          `Replace the case at least every 1–3 months (many advise with every new bottle)`,
          `Protein deposits reduce wettability and comfort, blur vision, harbour microbes and can trigger CLPC, so clean every night`,
          `Rinse the case with tap water once a week to wash out old solution`,
        ],
        answers: [0, 1, 2, 3, 4],
        why: { 5: `Tap water is the main source of Acanthamoeba in lens cases.` },
        good: `Yes. Rub, rinse, fresh solution, case care.`,
        bad: `Rub and rinse, fresh solution, air-dry the case, replace it regularly, never water.`,
        model: `<p>Cases develop biofilm within weeks; biofilm protects microbes from disinfectants. "Is it common to have multiple active ingredients?" Yes: Opti-Free (Polyquad + Aldox), Biotrue (PHMB + polyquaternium-1): broader spectrum at lower concentrations.</p>`,
      },
    ],
  },
);
