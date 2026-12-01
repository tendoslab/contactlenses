/* Predicted cases built from what the examiner actually asked across the whole 2026 week (Monday to Thursday).
 * NOT questions anyone has been asked yet. The 2026 pattern they copy:
 *   - a spectacle Rx with an axis that isn't made, then LARS at a clock position, then "why does it still rotate?";
 *   - a named product, then its numbers (Dk/t, modulus, water) and "why that one and not the other?";
 *   - "anything else?" and "are you sure?" after every answer, pushing for mechanisms rather than lists;
 *   - specific care questions (Aldox, cysts, PureMoist vs RevitaLens, rub and rinse, peroxide);
 *   - a twist at the end: sport, keratoconus, extended wear, a review that goes wrong.
 * These lean harder and more specific than the real cases, and spread into the topics 2026 only brushed:
 * infiltrates vs MK, multifocal fitting, keratoconus and sclerals, oxygen and material numbers, and RGP optics.
 * Source starts with "Predicted" so they stay out of the 2026 filter and out of the Ocumon rarity counts.
 */
window.CASES = window.CASES || [];

window.CASES.push(
  // ------------------------------------------------------------------ 1. oblique toric, residual cyl, infiltrates
  {
    id: 'p26-oblique-toric-infiltrate', cat: 'soft', source: 'Predicted · 2026 patterns', title: 'Oblique toric physio: residual cyl and a white spot',
    theme: 'Oblique axes and nasal torque · LARS by clock hour · blur from rotation · toric Dk/t · hand sanitiser · infiltrate or MK?',
    patient: '27 y/o physiotherapist. First-time wearer, wants dailies for clinic days and the gym. Healthy, no dry eye, no meds.',
    spec: { R: [-3.25, -1.5, 25], L: [-2.75, -1.25, 155] },
    steps: [
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: 'Convert and give the MyDay toric Rx you would order (cyl −0.75, −1.25, −1.75, −2.25; axes in 10° steps). Round any axis that isn\'t made the nasal-torque way.',
        accept: { R: { sph: [-3.25, -3.0], cyl: [-1.25], axis: [20] }, L: { sph: [-2.75, -2.5], cyl: [-1.25], axis: [160] } },
        good: 'Correct: both meridians vertexed, cyl rounded to a made step, and each axis rounded towards nasal rotation.',
        bad: 'Vertex both meridians, then round the cyl to −1.25. Axes 25 and 155 aren\'t made: RE subtract (x20), LE add (x160).',
        model: `<p><b>RE</b>: −3.25 → −3.13; −4.75 → −4.49. Exact −3.13/−1.37 x25. Cyl −1.25 is the nearest made step; keeping the SE (−3.81) gives −3.19, so <b>−3.25/−1.25</b> (−3.00 is defensible). x25 isn't made → RE nasal torque → subtract → <b>x20</b>.</p>
<p><b>LE</b>: −2.75 → −2.66; −4.00 → −3.82. Exact −2.66/−1.16 x155 → <b>−2.75/−1.25</b> (or −2.50). x155 isn't made → LE nasal torque → add → <b>x160</b>.</p>
<p>Say why you round towards nasal: lid forces usually push a toric nasally on the blink, so you pre-empt the rotation you expect.</p>`,
      },
      {
        phase: 'Toric stability', topic: 'fitting', type: 'mcq',
        q: '"The LE lens marking sits steadily at 7 o\'clock. What do you order, and why does one clock hour matter so much?"',
        options: [
          'One clock hour is 30°. 7 o\'clock is to my left, so add: 160 + 30 = 190 → x10. Same powers. The new lens will also sit at 7 o\'clock, and that\'s fine because the axis now allows for it.',
          'One clock hour is 15°. 7 o\'clock is to my left, so add: 160 + 15 = 175 → order x170 or x180, whichever is made.',
          'One clock hour is 30°. 7 o\'clock is to my left, so subtract: 160 − 30 = x130, and expect the new lens to sit at 6 o\'clock.',
          'A stable rotation doesn\'t need an axis change. Leave x160 and recheck at the 1-week review, because the lens will settle back to 6 o\'clock.',
        ],
        answer: 0,
        why: {
          1: '12 hours share 360°, so one hour is 30°, not 15°.',
          2: 'LARS: Left Add, Right Subtract, as you see it. 7 o\'clock is on your left.',
          3: 'A stable rotation is predictable, so you compensate for it. Only a lens that swings needs a better-stabilised design.',
        },
        good: 'Right: 30° per hour, left add, and the new lens still sits at 7.',
        bad: 'One clock hour is 30°. 7 o\'clock is on your left → add → 160 + 30 = 190 → x10.',
        model: `<p>12 clock hours share 360°, so <b>1 hour = 30°</b>. Viewed from in front, 7 o'clock is to your left → <b>add</b> → 160 + 30 = 190 → <b>x10</b>. Powers unchanged.</p><p>The new lens will still sit at 7 o'clock: the lens rotates the same way, but its axis now lands where the eye needs it. If the marking swings rather than sits, don't compensate: change design (different ballast or stabilisation) instead.</p>`,
      },
      {
        phase: 'Toric stability', topic: 'rx', type: 'mcq',
        q: '"If the RE lens is 10° off and you don\'t fix it, how much does it cost her?" (CL cyl −1.25.)',
        options: [
          'About −0.45 DC of residual astigmatism at an oblique axis (2 × C × sin θ ≈ 2 × 1.25 × 0.17), roughly a third of the cyl for every 10° off. Enough to notice at −1.25 DC; much worse at higher cyls.',
          'About −0.12 DC: residual cyl is the cyl times the angle in radians divided by ten, so 10° barely matters below −2.00 DC.',
          'Exactly −1.25 DC: any misalignment cancels the toric correction completely, so she would see as if she had no cyl correction at all.',
          'About −2.50 DC: the residual doubles the cyl because the lens and eye cylinders add when they are crossed.',
        ],
        answer: 0,
        why: {
          1: 'Residual cyl ≈ 2C·sin θ = 2 × 1.25 × sin 10° ≈ 0.43 D.',
          2: 'Full loss of correction only comes at 30°, where 2C·sin 30° = C. At 10° it is about a third.',
          3: 'Crossed cylinders at 90° give that, not 10°.',
        },
        good: 'Correct: ≈ 0.43 D, the "one third per 10°" rule of thumb.',
        bad: 'Residual ≈ 2C·sin θ. At 10° that\'s about a third of the cyl: ≈ −0.45 DC here.',
        model: `<p>Misaligned cylinders leave a residual cyl of about <b>2 × C × sin θ</b> at an oblique axis. 2 × 1.25 × sin 10° = <b>0.43 D</b>. Rules of thumb: <b>10° costs about a third of the cyl; 30° costs all of it</b>.</p><p>So rotation matters more as the cyl rises: 10° off a −2.25 DC lens leaves about −0.75 DC, which is why the examiner kept asking "how much rotation is too much?" Also expect the over-refraction to show a cyl at an odd axis: that's the signature of a rotated toric.</p>`,
      },
      {
        phase: 'Materials', topic: 'materials', type: 'mcq',
        q: '"MyDay sphere is quoted at Dk/t 100, but MyDay toric at 80. Same material. Why?"',
        options: [
          'Dk is a property of the material, but Dk/t depends on thickness. A toric is thicker (ballast zone, thickness differential for stability), so less oxygen gets through. The quoted figure is usually at the centre of a −3.00 lens; at the ballast it\'s lower still.',
          'The toric is made in a different stenfilcon formulation with less silicone, because a stiffer material would rotate more.',
          'The toric has a higher water content to stop it dehydrating at the ballast, and more water means a lower Dk in a hydrogel.',
          'Dk/t is measured on the eye for torics but in a lab for spheres, so the numbers aren\'t really comparable.',
        ],
        answer: 0,
        why: {
          1: 'Same stenfilcon A. The difference is thickness.',
          2: 'Both are 54% water SiHy; and in SiHy, more water usually lowers Dk, not the other way round.',
          3: 'Both are lab figures, normally at −3.00 D centre thickness.',
        },
        good: 'Yes: same Dk, more t.',
        bad: 'Dk is the material; Dk/t falls with thickness, and a toric is thicker, especially at the ballast.',
        model: `<p><b>Dk</b> = permeability of the material. <b>Dk/t</b> = transmissibility of that lens = Dk ÷ thickness. Torics carry extra thickness for stabilisation (prism ballast or thick zones), so their Dk/t is lower, and it varies across the lens: lowest at the ballast, which sits inferiorly where the lower lid already covers it.</p><p>Quoted Dk/t is normally at the centre of a −3.00 D lens. High plus lenses are thicker in the middle, so their real Dk/t is lower than the box says.</p>`,
      },
      {
        phase: 'Lifestyle', topic: 'history', type: 'multi',
        q: '"She uses alcohol hand rub between every patient. Anything you\'d tell her about handling lenses?" Select everything you would say.',
        options: [
          'Wash with soap and water and dry with a lint-free towel before handling lenses; don\'t handle them straight after hand rub',
          'Alcohol or sanitiser residue on the fingers stings and can damage the lens surface or the epithelium',
          'If she must adjust a lens at work, wash first, or carry a spare daily rather than touching the lens',
          'Hand rub is fine immediately before insertion, because the alcohol sterilises the lens as well',
          'Use tap water to rinse the hand rub off the lens if it stings',
          'Moisturising hand creams are a good idea just before insertion to stop the fingers sticking to the lens',
        ],
        answers: [0, 1, 2],
        why: {
          3: 'Alcohol on a lens stings and can be toxic to the epithelium; it is not a lens disinfectant.',
          4: 'Never tap water on lenses: Acanthamoeba.',
          5: 'Creams leave a film on the lens: blur and deposits. Wash and dry, don\'t moisturise, before handling.',
        },
        good: 'Good: wash, dry, then handle; carry a spare.',
        bad: 'Hand rub and creams both transfer to the lens. Wash with soap, dry with lint-free towel, then handle. No tap water on lenses.',
        model: `<p>Hand hygiene is the first line of defence, but <b>sanitiser is not the same as clean, dry hands for lens handling</b>: alcohol residue stings, can disrupt the epithelium and can spoil the lens surface. Wash with soap and water, dry thoroughly with a lint-free towel, then handle. Avoid lotions and creams before handling.</p><p>A physio touching patients all day may want to adjust a lens at work: carry spare dailies, or wash first. Never rinse with tap water.</p>`,
      },
      {
        phase: 'Aftercare', topic: 'complications', type: 'mcq',
        q: 'Two weeks in: a small (0.3 mm) grey-white spot near the RE limbus at 10 o\'clock, epithelium intact (no stain), mild sectoral redness, no pain, VA 6/6. "What is it, and what do you do?"',
        options: [
          'A small peripheral sterile infiltrate (asymptomatic infiltrative keratitis). Stop wear until it clears, review in a few days, then look for the cause (lens hygiene, fit, solution if not daily) before restarting. Not microbial keratitis: small, peripheral, intact epithelium, no pain.',
          'Microbial keratitis. Start a topical steroid to quieten the inflammation and refer to ophthalmology within the week.',
          'A CLPU. Continue wear and add lubricating drops, because CLPUs resolve on their own without changing anything.',
          'Acanthamoeba keratitis in its earliest stage. Refer same day for corneal scrapes before it spreads.',
        ],
        answer: 0,
        why: {
          1: 'Nothing here says MK (no epithelial defect, no pain, peripheral, tiny). And never start a steroid on a possibly infected cornea yourself.',
          2: 'A CLPU has a focal excavated epithelial defect that stains, and it is usually painful; and you always stop wear.',
          3: 'Acanthamoeba is painful (often out of proportion to the signs) and usually follows water exposure; it doesn\'t look like a tiny peripheral spot with intact epithelium.',
        },
        good: 'Correct. Small, peripheral, intact, painless → sterile infiltrate; still stop wear.',
        bad: 'Use the "PEDAL" features: Pain, Epithelial defect, Discharge, AC reaction, Location. All point away from MK here.',
        model: `<p>Small, peripheral, round, <b>epithelium intact</b>, minimal symptoms, good VA → <b>sterile (asymptomatic) infiltrate</b>. Still <b>stop lens wear</b>, review in 2–3 days and until it clears, then work out the cause (hypoxia, toxicity, bacterial bioburden on a reused lens, poor hygiene, tight fit).</p><p>Red flags that make it MK until proven otherwise: <b>central/paracentral, &gt;1 mm, overlying epithelial defect, pain, discharge, AC cells/flare, reduced VA</b>.</p>`,
      },
      {
        phase: 'Aftercare', topic: 'complications', type: 'match',
        q: '"How would you tell them apart?" Match each picture to the most likely diagnosis.',
        rows: [
          { label: 'Central, 2 mm, epithelial defect over a dense infiltrate, pain, discharge, AC cells', options: ['Microbial keratitis', 'CLPU', 'Sterile infiltrates', 'Acanthamoeba keratitis'], answer: 0 },
          { label: 'Single round peripheral lesion with focal excavation, after sleeping in lenses; heals to a faint scar', options: ['Microbial keratitis', 'CLPU', 'Sterile infiltrates', 'Acanthamoeba keratitis'], answer: 1 },
          { label: 'Several tiny peripheral grey dots, intact epithelium, little or no discomfort', options: ['Microbial keratitis', 'CLPU', 'Sterile infiltrates', 'Acanthamoeba keratitis'], answer: 2 },
          { label: 'Severe pain out of proportion to signs, radial perineural infiltrates, later a ring infiltrate; swims in lenses', options: ['Microbial keratitis', 'CLPU', 'Sterile infiltrates', 'Acanthamoeba keratitis'], answer: 3 },
        ],
        good: 'All four right. That\'s the differential she wants out loud.',
        bad: 'Size, location, epithelium and pain decide it. Perineuritis and pain out of proportion = Acanthamoeba.',
        model: `<table class="t"><tr><th></th><th>MK (bacterial)</th><th>CLPU</th><th>Sterile infiltrates</th><th>Acanthamoeba</th></tr>
<tr><td>Site</td><td>Central/paracentral</td><td>Peripheral</td><td>Peripheral, often multiple</td><td>Central or paracentral</td></tr>
<tr><td>Size</td><td>&gt;1 mm, grows</td><td>&lt;1 mm, round</td><td>Tiny</td><td>Variable; ring later</td></tr>
<tr><td>Epithelium</td><td>Defect, excavated</td><td>Focal excavation</td><td>Intact</td><td>Irregular, pseudodendrites</td></tr>
<tr><td>Pain</td><td>Moderate–severe</td><td>Mild–moderate</td><td>None–mild</td><td>Severe, out of proportion</td></tr>
<tr><td>Action</td><td>Same-day referral</td><td>Stop wear, monitor</td><td>Stop wear, monitor</td><td>Same-day referral</td></tr></table>`,
      },
      {
        phase: 'Plan', topic: 'complications', type: 'open',
        q: '"It\'s MK. Talk me through what you do in the next hour." Say your answer, then reveal.',
        good: '', bad: '',
        model: `<ul><li><b>Same-day referral</b> to an ophthalmologist or eye emergency department; phone ahead.</li>
<li><b>Stop lens wear</b>. Keep the <b>lens, case and solution</b> in a clean bag and send them with the patient for culture.</li>
<li><b>Don't patch</b>, and don't start a steroid. Don't instil anything that could interfere with cultures unless the receiving doctor asks you to.</li>
<li>Document VA, size and location of the infiltrate and defect (measure with the slit beam), AC reaction, photos if you can.</li>
<li>Write a referral letter: lens type and modality, wearing habits (sleeping, water exposure), onset, findings.</li>
<li>Tell the patient why it's urgent and what to expect (scrapes, intensive antibiotic drops, often hourly at first). Follow up to make sure they went.</li></ul>`,
      },
    ],
  },

  // ------------------------------------------------------------------ 2. presbyope multifocal
  {
    id: 'p26-multifocal-first-fit', cat: 'presbyopia', source: 'Predicted · 2026 patterns', title: 'First multifocal at 47: dominance, design and troubleshooting',
    theme: 'Spherical equivalent for MF · sensory vs sighting dominance · centre-near vs centre-distance · binocular over-refraction · distance blur fixes · night halos · dry eye in perimenopause',
    patient: '47 y/o marketing manager. Wears monthly spheres, now holds her phone at arm\'s length. Doesn\'t want reading glasses over her lenses. Eyes feel dry by 3 pm.',
    spec: { R: [-2.0, -0.5, 180], L: [-2.25, 0, 0], add: 1.75 },
    steps: [
      {
        phase: 'Convert Rx', topic: 'rx', type: 'rx',
        q: 'A multifocal sphere only. Give the distance CL power you would start with for each eye (use the spherical equivalent for the −0.50 DC).',
        accept: { R: { sph: [-2.25], cyl: [0], axis: [] }, L: { sph: [-2.25], cyl: [0], axis: [] } },
        good: 'Correct: SE of the RE is −2.25, and neither eye needs a vertex change at this power.',
        bad: 'RE SE = −2.00 + (−0.50 ÷ 2) = −2.25. Below ±4 D the vertex change is under 0.12 D. Put 0 in cyl.',
        model: `<p><b>RE</b>: SE −2.25 (vertexed −2.19) → <b>−2.25</b>. <b>LE</b>: −2.25 → −2.19 → <b>−2.25</b>.</p><p>−0.50 DC is usually left uncorrected in a multifocal: simultaneous-vision optics already trade some crispness, and toric multifocals cost more and fit less predictably. If she was very sensitive to that −0.50 DC, a toric multifocal (e.g. Biofinity toric multifocal) is the option.</p>`,
      },
      {
        phase: 'Presbyopia', topic: 'presbyopia', type: 'mcq',
        q: '"How do you find her dominant eye, and which method matters for a multifocal?"',
        options: [
          'Sensory dominance matters more: hold a +1.00 (or +1.50) lens over each eye in turn while she views distance binocularly; the eye where the blur bothers her more is dominant. Sighting dominance (hole-in-card) is quick but doesn\'t always match, and the blur test predicts who tolerates the reading bias better.',
          'Sighting dominance with a hole-in-card is the gold standard. Sensory testing is only for monovision, not multifocals.',
          'The eye with the better VA is always dominant, so you don\'t need a separate test.',
          'Dominance only matters for right-handed patients; for left-handers you give both eyes the same lens.',
        ],
        answer: 0,
        why: {
          1: 'Sighting dominance is about aiming, not about which eye tolerates blur; the +1.00 blur test is the more useful one for MF and monovision.',
          2: 'VA and dominance are separate; a dominant eye can have worse VA.',
          3: 'Handedness doesn\'t decide ocular dominance.',
        },
        good: 'Yes: the +1.00 blur test, because it predicts tolerance.',
        bad: 'Use sensory dominance (+1.00 blur test). Sighting (hole-in-card) is quick but less relevant.',
        model: `<p><b>Sensory</b> (blur tolerance): binocular distance target, a +1.00/+1.50 over one eye then the other; "which is more annoying?" → that eye is dominant. <b>Sighting</b>: hole-in-card or pointing. They often agree, but when they don't, the blur test is the one that predicts success with an add.</p><p>Why it matters: designs like Biofinity multifocal pair a centre-distance <b>D</b> lens on the dominant eye with a centre-near <b>N</b> lens on the other at higher adds, and every troubleshooting step starts with "which eye is dominant?".</p>`,
      },
      {
        phase: 'Lens choice', topic: 'presbyopia', type: 'mcq',
        q: '"How do most soft multifocals work, and why does pupil size matter?"',
        options: [
          'Simultaneous vision: concentric or aspheric zones put distance and near images on the retina at the same time, and the brain suppresses the blurred one. Pupil size decides how much of each zone is used, so small pupils (older, bright light) and large pupils (night) change what she sees. Most dailies are centre-near aspheric.',
          'Alternating vision: the lens translates up when she looks down, like a bifocal spectacle, so pupil size makes no difference.',
          'Diffractive optics split light into exactly two foci, so pupil size has no effect and halos never happen.',
          'Monovision in a single lens: the top half is distance and the bottom half is near, so it depends on head posture, not on the pupil.',
        ],
        answer: 0,
        why: {
          1: 'Translating designs are rigid (segmented RGPs). Soft lenses don\'t translate enough.',
          2: 'Soft multifocals are mostly refractive aspheric/concentric; and pupil size always matters.',
          3: 'That describes a translating segment, not how soft multifocals work.',
        },
        good: 'Right: simultaneous vision, pupil-dependent.',
        bad: 'Soft multifocals are simultaneous-vision designs; pupil size changes the mix of distance and near.',
        model: `<p>Soft multifocals are <b>simultaneous vision</b>: aspheric or concentric power zones, both images on the retina at once; the brain picks the useful one. <b>Centre-near</b> aspheric designs dominate dailies (MyDay multifocal, Dailies Total1 multifocal, Acuvue Oasys MAX 1-Day multifocal, all with low/medium/high adds). <b>Biofinity multifocal</b> offers <b>D</b> (centre-distance) and <b>N</b> (centre-near) lenses, adds +1.00 to +2.50.</p><p>Pupil: small pupils see mostly the centre zone; at night large pupils bring in more of the periphery → halos, ghosting, lower contrast. Tell her that night driving is where she will notice it most.</p>`,
      },
      {
        phase: 'Fit', topic: 'fitting', type: 'mcq',
        q: '"The lenses are on. How do you assess her vision with a multifocal?"',
        options: [
          'Let them settle 10–15 minutes, then test binocularly in normal room lighting with real tasks (phone, computer, distance across the room). Over-refract binocularly with handheld ±0.25 lenses, not in a phoropter, and only refine monocularly if one eye clearly lags.',
          'Test each eye monocularly in the phoropter straight away, under dim lighting, and change the add until each eye reads N5 at 40 cm.',
          'Measure high-contrast VA with the room lights off and the chart projected, because that\'s the hardest condition and will show the lens\'s true performance.',
          'Use a full subjective refraction over the lenses and order whatever the phoropter gives, because simultaneous designs behave like single-vision lenses.',
        ],
        answer: 0,
        why: {
          1: 'Phoropters change pupil size and convergence; monocular testing hides the binocular summation the design relies on.',
          2: 'Dim light enlarges the pupil and exaggerates halos; assess in the lighting she uses.',
          3: 'Simultaneous designs don\'t behave like single vision; small binocular changes with handheld lenses are the rule.',
        },
        good: 'Yes: settle, binocular, real tasks, handheld lenses.',
        bad: 'Assess binocularly in normal light after settling, with handheld ±0.25 over-refraction, not a phoropter.',
        model: `<p>Settle <b>10–15 min</b> (tear film and lens centration). Test <b>binocularly</b> first, in <b>normal lighting</b>, with <b>her own tasks</b>. Over-refract with <b>handheld ±0.25 D</b> flippers, binocularly; a phoropter alters pupil size and convergence and makes multifocals look worse than they are. Set expectations: "good enough at all distances", not perfect at one.</p><p>Review after a week of real wear before changing anything big: neural adaptation takes days.</p>`,
      },
      {
        phase: 'Troubleshoot', topic: 'presbyopia', type: 'multi',
        q: '"A week later: near is great, distance is a bit blurry. What can you change?" Select every reasonable step.',
        options: [
          'Binocular over-refraction: add −0.25 D to the dominant eye\'s distance power if it improves distance without spoiling near',
          'Lower the add in the dominant eye (e.g. medium → low, or N → D lens)',
          'Recheck which eye is dominant; it may have been mislabelled',
          'Check centration: a decentred lens shifts the zones off the pupil',
          'Increase the add in both eyes, because more add widens every zone',
          'Switch her to a phoropter refraction and order the monocular result for each eye',
        ],
        answers: [0, 1, 2, 3],
        why: {
          4: 'More add pushes vision further towards near and makes distance worse.',
          5: 'Monocular phoropter results don\'t reflect how simultaneous designs work binocularly.',
        },
        good: 'Good: work on the dominant eye\'s distance first.',
        bad: 'Distance blur → favour distance in the dominant eye: extra −0.25, lower add, check dominance and centration.',
        model: `<p><b>Distance blur</b>: work on the <b>dominant eye</b>: binocular −0.25 over-refraction, lower its add (or swap to a centre-distance lens), confirm dominance, check centration. <b>Near blur</b>: the reverse on the non-dominant eye: +0.25, or a higher add.</p><p>Change one thing at a time, and one eye at a time, then reassess binocularly.</p>`,
      },
      {
        phase: 'Troubleshoot', topic: 'presbyopia', type: 'mcq',
        q: '"She says headlights have halos when she drives home at night. Why, and what do you offer?"',
        options: [
          'At night the pupil dilates and takes in the peripheral zones, so the out-of-focus image adds halos and lowers contrast. Check centration first; then options are a lower add or a distance-biased lens in the dominant eye, or distance-only lenses or specs for long night drives.',
          'Halos mean the lens is too tight and the cornea is oedematous; refit a flatter base curve and they\'ll go.',
          'It\'s a sign of early cataract and has nothing to do with the lenses, so refer her to an ophthalmologist.',
          'Halos happen in the first week only; tell her they always disappear with adaptation, so there\'s nothing to change.',
        ],
        answer: 0,
        why: {
          1: 'Oedema can cause halos, but at 47 in a well-fitted SiHy the multifocal optics are the obvious cause.',
          2: 'Possible, but check the lens first: the pupil-dependent optics explain it, and her VA is good.',
          3: 'Adaptation helps, but halos at night are inherent to simultaneous vision for some patients.',
        },
        good: 'Yes: big pupil, peripheral zones, and practical fixes.',
        bad: 'Night = large pupil = more of the out-of-focus zone. Check centration, reduce the add, or use a distance option for night driving.',
        model: `<p>Simultaneous vision always carries some out-of-focus light; at night the larger pupil admits more of it. Fixes: <b>check centration</b>, lower the add or bias the dominant eye to distance, or a <b>distance-only pair</b> (or specs) for long night drives. Monovision is another option, at the cost of stereopsis.</p><p>Be honest about driving: if vision isn't safe at night, she must not drive in them at night.</p>`,
      },
      {
        phase: 'Comfort', topic: 'materials', type: 'multi',
        q: '"Her eyes feel dry by 3 pm. What would you ask about, and what can you change?" Select every reasonable answer.',
        options: [
          'Ask about perimenopause, HRT and systemic medications (antihistamines, antidepressants), which reduce tear production',
          'Look at the lid margins and meibomian glands; treat MGD with warm compresses and lid hygiene',
          'Consider a daily disposable multifocal so there\'s no deposit build-up or preservative exposure',
          'Use preservative-free, CL-compatible lubricants, and reduce wearing time on long screen days',
          'Fit a higher-water hydrogel, because more water always means less dryness',
          'Tell her it\'s normal at her age and nothing can be done except stopping lenses',
        ],
        answers: [0, 1, 2, 3],
        why: {
          4: 'High-water hydrogels can dehydrate more on the eye and pull water from the tear film; water content alone doesn\'t predict comfort.',
          5: 'Contact lens discomfort is common and often manageable; don\'t give up before managing it.',
        },
        good: 'Good: cause, lids, modality, drops, wearing time.',
        bad: 'Look for the cause (hormones, meds, MGD), then change modality and use preservative-free drops. "More water" isn\'t the answer.',
        model: `<p>History: hormones (perimenopause, HRT), meds (antihistamines, antidepressants, isotretinoin), screens, air-con. Exam: tear break-up, lid margins and <b>meibomian glands</b>, lid wiper epitheliopathy. Manage: <b>lid hygiene and warm compresses</b>, a <b>daily disposable</b> multifocal, <b>preservative-free</b> CL-compatible drops, shorter wear on long days, blink breaks. More water in a lens doesn't mean more comfort.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ 3. keratoconus soccer player
  {
    id: 'p26-kc-scleral-soccer', cat: 'specialty', source: 'Predicted · 2026 patterns', title: 'Keratoconus soccer player: corneal RGP or scleral?',
    theme: 'Why specs fail in KC · slit-lamp signs · three-point touch · when to go scleral · scleral clearance and landing · midday fogging · hypoxia under sclerals · cross-linking',
    patient: '22 y/o uni student who plays soccer twice a week. Keratoconus diagnosed 2 years ago; cross-linking RE last year. Specs give R 6/12, L 6/7.5. Wants clear vision for study and sport.',
    findings: 'Ks R 46.50 @ 20 / 51.00 @ 110, inferior steepening on topography; L 44.00 @ 165 / 45.50 @ 75. RE: Fleischer ring, faint Vogt striae. Thinnest pachymetry R 452 µm.',
    spec: { R: [-4.5, -4.0, 20], L: [-2.0, -1.5, 160] },
    steps: [
      {
        phase: 'History', topic: 'specialty', type: 'mcq',
        q: '"Why can\'t specs or a soft toric get her RE to 6/6?"',
        options: [
          'The cornea is irregular (irregular astigmatism and higher-order aberrations like coma). Specs and soft torics only correct regular sphere and cyl. A rigid lens replaces the irregular front surface with a smooth one, and the tear lens fills in the irregularity.',
          'The cyl is over −3.00 D, and no spectacle or soft lens can correct more than −3.00 DC.',
          'Cross-linking has made the cornea opaque, so no lens can improve vision beyond 6/12.',
          'She has amblyopia from the keratoconus, so the best-corrected VA is limited whatever you use.',
        ],
        answer: 0,
        why: {
          1: 'Specs and custom soft torics go well beyond −3.00 DC; the problem is irregularity, not size.',
          2: 'CXL can leave a faint stromal haze, but not enough to limit VA to 6/12 here.',
          3: 'KC usually starts in the teens or later; amblyopia isn\'t the explanation.',
        },
        good: 'Yes: irregular astigmatism, fixed by a rigid optical surface.',
        bad: 'The problem is irregular astigmatism and HOAs. A rigid lens and its tear lens mask them; specs and soft torics can\'t.',
        model: `<p>KC gives <b>irregular astigmatism</b> and <b>higher-order aberrations</b> (mostly vertical coma from the inferior cone). Specs and soft torics correct only regular sphere and cyl. A <b>rigid lens</b> (corneal RGP, scleral, hybrid) presents a smooth front surface, and the tear layer behind it neutralises most of the corneal irregularity. That's why rigid lenses are first-line visual correction in KC.</p>`,
      },
      {
        phase: 'Signs', topic: 'specialty', type: 'match',
        q: '"What signs would you look for?" Match each sign to what it is.',
        rows: [
          { label: 'Fleischer ring', options: ['Iron deposit at the base of the cone, best seen in cobalt blue', 'Vertical stress lines in the deep stroma that fade with pressure on the globe', 'V-shaped bulge of the lower lid on downgaze (advanced)', 'Sudden stromal oedema from a break in Descemet\'s membrane'], answer: 0 },
          { label: 'Vogt\'s striae', options: ['Iron deposit at the base of the cone, best seen in cobalt blue', 'Vertical stress lines in the deep stroma that fade with pressure on the globe', 'V-shaped bulge of the lower lid on downgaze (advanced)', 'Sudden stromal oedema from a break in Descemet\'s membrane'], answer: 1 },
          { label: 'Munson\'s sign', options: ['Iron deposit at the base of the cone, best seen in cobalt blue', 'Vertical stress lines in the deep stroma that fade with pressure on the globe', 'V-shaped bulge of the lower lid on downgaze (advanced)', 'Sudden stromal oedema from a break in Descemet\'s membrane'], answer: 2 },
          { label: 'Acute hydrops', options: ['Iron deposit at the base of the cone, best seen in cobalt blue', 'Vertical stress lines in the deep stroma that fade with pressure on the globe', 'V-shaped bulge of the lower lid on downgaze (advanced)', 'Sudden stromal oedema from a break in Descemet\'s membrane'], answer: 3 },
        ],
        good: 'All right. Then say that topography/tomography picks it up before any of these.',
        bad: 'Fleischer = iron ring; Vogt = stress lines; Munson = lid bulge; hydrops = Descemet\'s break.',
        model: `<p>Early: <b>topography/tomography</b> (inferior steepening, asymmetric bowtie, posterior elevation, thinning), scissors reflex on retinoscopy, oil-droplet reflex. Slit lamp: <b>Fleischer ring</b>, <b>Vogt's striae</b>, thinning, apical scarring. Late: <b>Munson's</b> and <b>Rizzuti's</b> signs, <b>hydrops</b>.</p>`,
      },
      {
        phase: 'RGP', topic: 'rgp', type: 'mcq',
        q: '"If you fit a corneal RGP, what fluorescein pattern are you aiming for, and what do you avoid?"',
        options: [
          'Three-point touch: a light feather touch at the apex shared with mid-peripheral bearing, so no single area takes the load. Avoid heavy apical bearing, which is linked to apical scarring and discomfort, and avoid excessive apical clearance with bubbles and a lens that won\'t centre.',
          'Heavy apical bearing: pressing on the cone flattens it and slows progression, so the firmer the touch the better.',
          'Wide apical clearance with no touch anywhere, because any contact with a KC cornea causes scarring.',
          'An alignment pattern identical to a normal cornea: fit on flat K and accept whatever pattern results.',
        ],
        answer: 0,
        why: {
          1: 'Bearing on the cone doesn\'t stop progression; it is associated with apical staining and scarring.',
          2: 'Some apical clearance designs are used, but "no touch anywhere" is hard to achieve on a corneal lens and gives bubbles and poor centration.',
          3: 'Flat-K fitting doesn\'t work on an irregular cone; KC designs use smaller optic zones and steeper BOZRs.',
        },
        good: 'Yes: share the load, protect the apex.',
        bad: 'Aim for three-point touch; avoid heavy apical bearing (scarring) and big clearance (bubbles, decentration).',
        model: `<p>KC-specific corneal RGPs (e.g. Rose K2) have small optic zones and a range of peripheral lifts. Aim for <b>three-point touch</b>: feather-light apical touch, light mid-peripheral bearing, adequate edge lift. Avoid <b>heavy apical bearing</b> (apical staining and scarring) and <b>excess apical clearance</b> (bubbles, flexure, poor centration).</p>`,
      },
      {
        phase: 'Lens choice', topic: 'specialty', type: 'multi',
        q: '"She plays soccer. When would you go to a scleral lens instead?" Select every good reason.',
        options: [
          'Corneal RGP keeps decentring or dislodging, which matters in contact sport',
          'She can\'t tolerate a corneal RGP for long enough (comfort)',
          'The cone is large, low or advanced, so a corneal lens can\'t centre or keeps bearing on the apex',
          'Ocular surface disease where a fluid reservoir would protect the cornea',
          'Sclerals need no handling skills, so she won\'t need any teaching',
          'Sclerals are always the cheapest option, so try them first',
        ],
        answers: [0, 1, 2, 3],
        why: {
          4: 'Sclerals need more handling skill: filling the bowl, insertion face-down, removal with a plunger.',
          5: 'Sclerals are custom and usually the most expensive option.',
        },
        good: 'Good: stability, comfort, advanced cones, surface protection.',
        bad: 'Sclerals win on stability, comfort and advanced cones; they cost more and need more handling skill.',
        model: `<p>A scleral vaults the cornea and lands on the conjunctiva/sclera, so it <b>doesn't move</b>, can't be knocked out easily, and is often <b>more comfortable</b> than a corneal RGP. Good for <b>contact sport</b>, <b>RGP intolerance or decentration</b>, <b>advanced or low cones</b>, post-graft, and surface disease. Downsides: cost, handling (fill, insert, plunger), midday fogging, and oxygen through a thick lens plus tear reservoir.</p>`,
      },
      {
        phase: 'Fit', topic: 'specialty', type: 'multi',
        q: '"Talk me through assessing a scleral fit." Select everything you would check.',
        options: [
          'Central clearance after settling (often aiming for roughly 200–300 µm once settled; compare with the known lens thickness in an optic section, or use OCT)',
          'Limbal clearance all the way round, with no bearing at the limbus',
          'The landing zone: aligned with the sclera, no blanching of the conjunctival vessels (impingement) and no edge lift',
          'That the lens has settled for at least 20–30 minutes before judging clearance, because it sinks into the conjunctiva',
          'Lens movement of about 1 mm on each blink, the same as a soft lens',
          'Fluorescein pattern on the cornea showing three-point touch',
        ],
        answers: [0, 1, 2, 3],
        why: {
          4: 'A scleral shouldn\'t move noticeably on the blink; movement means poor landing.',
          5: 'A scleral shouldn\'t touch the cornea at all.',
        },
        good: 'Yes: centre, limbus, landing, and allow settling.',
        bad: 'Sclerals clear the whole cornea and limbus and land without blanching or edge lift. They don\'t move like soft lenses.',
        model: `<p><b>Central clearance</b>: judged against the lens thickness in an optic section or with OCT; lenses settle (often 100 µm or more over the first hours), so fit with that in mind. <b>Limbal clearance</b> 360°. <b>Landing zone</b>: no blanching (too tight) and no edge lift or bubbles (too flat). Check after settling, and at a review after several hours of wear.</p>`,
      },
      {
        phase: 'Aftercare', topic: 'specialty', type: 'mcq',
        q: '"At the 1-month review she says vision goes foggy after a few hours. Why, and what do you do?"',
        options: [
          'Midday fogging: debris and mucin build up in the tear reservoir behind the lens. She can remove and refill with fresh preservative-free saline midway through the day; also check for excess clearance or a poor landing that lets tear debris in, and treat lid disease.',
          'The lens is too loose and moving; make every curve steeper so it moves less.',
          'It\'s corneal oedema from too little clearance; double the central clearance to 800 µm.',
          'She\'s using the wrong solution to clean it; switching to a different MPS will fix it.',
        ],
        answer: 0,
        why: {
          1: 'Sclerals shouldn\'t move; and fogging comes from the reservoir, not movement.',
          2: 'More clearance makes a thicker reservoir: more debris and less oxygen, often worse.',
          3: 'Cleaning matters, but the fog comes from the tear reservoir during wear.',
        },
        good: 'Yes: reservoir debris; refill, refine the fit, treat the lids.',
        bad: 'Midday fogging = debris in the post-lens reservoir. Remove and refill, reduce excess clearance, improve the landing.',
        model: `<p><b>Midday fogging</b> is particulate and mucin debris in the post-lens tear reservoir. Manage: <b>remove and refill</b> with preservative-free saline mid-day; reduce <b>excess central clearance</b>; improve <b>landing zone</b> alignment (edge lift draws in tears and debris); treat <b>blepharitis/MGD</b> and allergy. Front-surface fogging is a different problem: poor wettability or lens deposits.</p>`,
      },
      {
        phase: 'Oxygen', topic: 'materials', type: 'mcq',
        q: '"How do you keep her cornea healthy under a scleral?"',
        options: [
          'Oxygen has to get through the lens and the tear reservoir, so use a high-Dk material (100+), keep the lens as thin as practical and avoid excessive clearance. Watch for oedema (microcysts, striae, haze), especially in grafts or low endothelial cell counts.',
          'Oxygen comes from the tear exchange under the lens with each blink, so you want lots of movement and a loose landing.',
          'Use a low-Dk PMMA scleral, because it\'s thinner and stiffer and the cornea gets oxygen from the aqueous anyway.',
          'Sclerals sit on the sclera, so the cornea isn\'t affected and oxygen doesn\'t need to be considered.',
        ],
        answer: 0,
        why: {
          1: 'Scleral tear exchange is minimal; oxygen must diffuse through the lens and reservoir.',
          2: 'PMMA has almost no Dk; PMMA sclerals caused hypoxia. The cornea gets most of its oxygen from the air when the eyes are open.',
          3: 'The lens covers the entire cornea: oxygen through it is the main concern.',
        },
        good: 'Right: high Dk, thin lens, sensible clearance.',
        bad: 'Little tear exchange under a scleral: use high Dk, a thin lens and not too much clearance.',
        model: `<p>Under a scleral there's almost <b>no tear exchange</b>, so oxygen must diffuse through the <b>lens</b> and the <b>reservoir</b>. Choose <b>high-Dk</b> materials (≥100), keep the lens <b>thin</b>, and don't over-vault. Watch for <b>oedema</b> (microcysts, striae, haze, morning blur), especially after grafts or with low endothelial counts. Fill with <b>preservative-free saline</b> (preservatives sit on the cornea for hours).</p>`,
      },
      {
        phase: 'Specialty', topic: 'specialty', type: 'mcq',
        q: '"What did cross-linking do to her cornea, and does it change your lens plan?"',
        options: [
          'Riboflavin plus UVA creates extra bonds between stromal collagen fibres, stiffening the cornea to halt progression. It isn\'t a cure: she still needs a rigid lens for vision. Wait until the cornea is stable (often around 3 months) before the final fit, as the topography can flatten a little.',
          'It reshaped the cornea back to normal, so she can now wear standard soft spherical lenses.',
          'It removed the cone, like a corneal transplant, so the lens must be fitted as for a graft.',
          'Cross-linked corneas can never wear contact lenses again, so specs are the only option.',
        ],
        answer: 0,
        why: {
          1: 'CXL stabilises; it doesn\'t restore normal shape.',
          2: 'CXL doesn\'t remove tissue.',
          3: 'Rigid and scleral lenses are routinely fitted after CXL.',
        },
        good: 'Yes: halt, not cure; refit once stable.',
        bad: 'CXL stiffens the stroma to halt progression. It\'s not a cure; refit once stable, around 3 months.',
        model: `<p><b>Corneal cross-linking</b>: riboflavin drops, then UVA, forms new bonds between collagen fibrils → stiffer cornea → <b>halts progression</b> in most eyes. Vision isn't restored; there can be mild flattening and transient haze. Refit once <b>topography and refraction are stable</b> (often around 3 months). Keep monitoring the LE for progression too.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ 4. rapid-fire numbers and "why?"
  {
    id: 'p26-rapid-fire-numbers', cat: 'soft', source: 'Predicted · 2026 patterns', title: 'Rapid-fire: the numbers and the "why?"',
    theme: 'Dk and Dk/t units · oxygen criteria · Dk vs water in hydrogel and SiHy · FDA groups and protein · tear exchange · pervaporation staining · "no rub" history · peroxide neutralisation · topping off',
    patient: 'No patient: the examiner runs out of case and fires quick questions to test the depth behind your earlier answers.',
    spec: {},
    steps: [
      {
        phase: 'Materials', topic: 'materials', type: 'match',
        q: '"You keep saying Dk/t. Give me the oxygen numbers." Match each criterion.',
        rows: [
          { label: 'Holden–Mertz: avoid oedema in daily wear', options: ['Dk/t ≈ 24', 'Dk/t ≈ 35', 'Dk/t ≈ 87', 'Dk/t ≈ 125'], answer: 0 },
          { label: 'Harvitt–Bonanno: avoid stromal anoxia, open eye', options: ['Dk/t ≈ 24', 'Dk/t ≈ 35', 'Dk/t ≈ 87', 'Dk/t ≈ 125'], answer: 1 },
          { label: 'Holden–Mertz: limit overnight oedema to 4% (extended wear)', options: ['Dk/t ≈ 24', 'Dk/t ≈ 35', 'Dk/t ≈ 87', 'Dk/t ≈ 125'], answer: 2 },
          { label: 'Harvitt–Bonanno: avoid anoxia, closed eye', options: ['Dk/t ≈ 24', 'Dk/t ≈ 35', 'Dk/t ≈ 87', 'Dk/t ≈ 125'], answer: 3 },
        ],
        good: 'All four. Then name a lens that meets the overnight figure: Air Optix Night & Day (175).',
        bad: 'Holden–Mertz 24 (DW) and 87 (EW); Harvitt–Bonanno 35 (open) and 125 (closed).',
        model: `<p><b>Holden–Mertz (1984)</b>: 24.1 to avoid daily-wear oedema; 87 to limit overnight oedema to the normal ~4%. <b>Harvitt–Bonanno (1999)</b>: 35 open eye and 125 closed eye to avoid anoxia through the whole cornea. Units ×10⁻⁹ (cm/s)(mL O₂/mL·mmHg).</p><p>Examples: MyDay 100, Biofinity 160, Air Optix Night &amp; Day 175 (all at −3.00 centre).</p>`,
      },
      {
        phase: 'Materials', topic: 'materials', type: 'mcq',
        q: '"Why does Dk go up with water content in a hydrogel, but down in a silicone hydrogel?"',
        options: [
          'In a hydrogel, oxygen travels through the water phase, so more water means more Dk (roughly exponentially). In a SiHy, oxygen travels mainly through the silicone phase; adding water dilutes the silicone, so Dk usually falls as water rises.',
          'Silicone hydrogels contain no water, so their Dk can\'t depend on water content at all.',
          'Water blocks oxygen in both materials; hydrogels only look more permeable because they are thinner.',
          'In both materials Dk rises with water; SiHys only appear different because they\'re measured at a different temperature.',
        ],
        answer: 0,
        why: {
          1: 'SiHys contain 24–55% water or more; water is needed for comfort and wettability.',
          2: 'In a hydrogel, oxygen dissolves in and moves through the water.',
          3: 'The trend genuinely reverses because the oxygen pathway differs.',
        },
        good: 'Yes: different oxygen pathways.',
        bad: 'Hydrogel: oxygen moves through water. SiHy: through silicone, which more water dilutes.',
        model: `<p><b>Hydrogel</b>: O₂ dissolves in and diffuses through water → Dk rises with water content. <b>SiHy</b>: O₂ diffuses mainly through the <b>silicone</b> channels → more water dilutes silicone → Dk tends to fall. Compare Air Optix Night &amp; Day (24% water, Dk/t 175) with MyDay (54% water, Dk/t 100).</p>`,
      },
      {
        phase: 'Materials', topic: 'materials', type: 'match',
        q: '"What are the FDA groups, and which one attracts the most protein?" Match each group.',
        rows: [
          { label: 'Group I', options: ['Low water (<50%), non-ionic', 'High water (>50%), non-ionic', 'Low water, ionic', 'High water, ionic: attracts the most protein (lysozyme)'], answer: 0 },
          { label: 'Group II', options: ['Low water (<50%), non-ionic', 'High water (>50%), non-ionic', 'Low water, ionic', 'High water, ionic: attracts the most protein (lysozyme)'], answer: 1 },
          { label: 'Group III', options: ['Low water (<50%), non-ionic', 'High water (>50%), non-ionic', 'Low water, ionic', 'High water, ionic: attracts the most protein (lysozyme)'], answer: 2 },
          { label: 'Group IV', options: ['Low water (<50%), non-ionic', 'High water (>50%), non-ionic', 'Low water, ionic', 'High water, ionic: attracts the most protein (lysozyme)'], answer: 3 },
        ],
        good: 'Right. Silicone hydrogels were later given their own group (V).',
        bad: 'Water splits I/II and III/IV; ionic charge splits I/II from III/IV. Group IV attracts the most protein.',
        model: `<p>Group I low-water non-ionic; II high-water non-ionic; III low-water ionic; <b>IV high-water ionic</b>, e.g. etafilcon A, which binds positively charged <b>lysozyme</b> heavily. SiHys were added as <b>Group V</b>; they attract less protein but more <b>lipid</b>.</p>`,
      },
      {
        phase: 'Fit', topic: 'fitting', type: 'mcq',
        q: '"How much of the tear film is exchanged under a lens with each blink: soft vs RGP?"',
        options: [
          'Soft: about 1–2% per blink. RGP: about 10–20% per blink. That\'s why soft lens wearers depend on lens Dk/t, and why an immobile soft lens traps debris and inflammatory cells.',
          'Soft: about 20%; RGP: about 1%, because soft lenses move more.',
          'Both about 50%, because the blink pumps tears equally under any lens.',
          'None under either lens; oxygen only comes through the lens material.',
        ],
        answer: 0,
        why: {
          1: 'It\'s the other way round: the RGP is smaller and moves more over a tear-filled gap.',
          2: 'Tear exchange under soft lenses is very small.',
          3: 'There is some exchange, especially under RGPs.',
        },
        good: 'Yes: soft ~1%, RGP ~10–20%.',
        bad: 'Soft ~1–2% per blink; RGP ~10–20%.',
        model: `<p><b>Soft</b>: ~1–2% per blink (large, draping lens). <b>RGP</b>: ~10–20% per blink (smaller lens, moves 1–2 mm, tear-filled edge clearance). Consequences: soft lens oxygen supply depends almost entirely on <b>Dk/t</b>; debris and inflammatory cells clear slowly under a tight soft lens (CLARE, CLPU risk).</p>`,
      },
      {
        phase: 'Complications', topic: 'complications', type: 'mcq',
        q: '"A thin, high-water hydrogel wearer has an arc of punctate staining in the inferior cornea. What is it?"',
        options: [
          'Pervaporation staining (the "smile" stain): water evaporates from the front of a thin high-water lens, which then draws water from the post-lens tear film and desiccates the inferior epithelium, where exposure and a poor blink are worst. Fix: thicker or lower-water lens, SiHy, or a daily with better wettability.',
          'SEAL: a superior arcuate epithelial lesion caused by a stiff lens; switch to a higher modulus.',
          'Solution toxicity from a preservative, which always presents as an inferior arc.',
          '3 and 9 staining from a lens that rides too high, so refit a smaller diameter.',
        ],
        answer: 0,
        why: {
          1: 'SEAL is superior and associated with high modulus; switch to a lower modulus.',
          2: 'Solution toxicity is usually diffuse punctate staining across the cornea.',
          3: '3 and 9 staining is an RGP problem at the horizontal limbus.',
        },
        good: 'Yes: pervaporation, the inferior smile.',
        bad: 'Inferior arc in a thin high-water hydrogel = pervaporation (desiccation) staining.',
        model: `<p><b>Pervaporation staining</b>: thin, high-water lenses dehydrate on the front surface and pull water through the lens from the post-lens tears → inferior arcuate desiccation ("smile"). Worse with incomplete blinking. Manage: thicker or lower-water lens, SiHy, blink exercises, lubricants.</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'mcq',
        q: '"Some solutions used to say \'no rub\'. Why do we still insist on rub and rinse?"',
        options: [
          'Rubbing and rinsing removes most of the deposits and microbes before disinfection even starts, and disinfectants work far less well on biofilm. The outbreaks of Fusarium (2006) and Acanthamoeba (2007) keratitis linked to two MPS products, with no-rub regimens and topping off, pushed the profession back to rub and rinse.',
          'Rubbing is only needed for RGP lenses; soft lens MPS really is no-rub.',
          'It\'s only a marketing instruction; the disinfectant does all the work regardless of rubbing.',
          'Rubbing is needed only to remove protein; microbes are killed whether or not you rub.',
        ],
        answer: 0,
        why: {
          1: 'Rub and rinse is recommended for soft lenses too, whatever the label says.',
          2: 'Rub and rinse removes a large share of the microbial load; it isn\'t cosmetic.',
          3: 'Biofilm and cysts survive disinfection better than free organisms; rubbing removes them.',
        },
        good: 'Yes: mechanical removal plus the outbreaks.',
        bad: 'Rub and rinse removes most microbes and biofilm before the disinfectant acts. The 2006–07 outbreaks are the reason it\'s back.',
        model: `<p>Rub (about 10–20 s per side) and rinse removes deposits and a large share of microbes; disinfectants work poorly on <b>biofilm</b> and <b>cysts</b>. <b>ReNu MoistureLoc</b> was withdrawn in 2006 after <b>Fusarium</b> keratitis, and <b>Complete MoisturePlus</b> in 2007 after <b>Acanthamoeba</b> keratitis; no-rub use and topping off were contributing factors.</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'mcq',
        q: '"How does AOSEPT Plus neutralise, and what happens if a patient puts it in an ordinary flat case?"',
        options: [
          'The platinum-coated disc in the special case catalyses 3% H₂O₂ into water and oxygen over about 6 hours. In a flat case there\'s no catalyst, so the solution stays at full strength: severe stinging, pain and epithelial damage when the lens goes in.',
          'It neutralises itself on contact with air, so any case works as long as the lid is left open.',
          'A catalase tablet is added after 6 hours; in a flat case it just neutralises more slowly.',
          'Peroxide is safe on the eye at 3%, so the case only matters for comfort.',
        ],
        answer: 0,
        why: {
          1: 'Peroxide doesn\'t neutralise in air within hours; the catalyst is in the case.',
          2: 'Catalase tablets belong to other systems (one- or two-step tablet systems); AOSEPT Plus uses the platinum disc.',
          3: '3% peroxide on the eye causes pain, redness and epithelial damage.',
        },
        good: 'Yes: platinum disc, 6 hours, never a flat case.',
        bad: 'AOSEPT Plus relies on the platinum disc in its own case; neutralisation takes about 6 h. No disc, no neutralisation.',
        model: `<p><b>AOSEPT Plus with HydraGlyde</b>: 3% H₂O₂, neutralised by the <b>platinum disc</b> in its own case to water and O₂ (you see the bubbles), ready after <b>6 hours</b>. Never use another case, never rinse with peroxide, never put it straight in the eye. Replace the case with each new bottle (the disc wears out).</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'multi',
        q: '"What do you tell a patient about the case?" Select every instruction you would give.',
        options: [
          'Empty it after every use; never top up old solution',
          'Rinse it with fresh solution (not tap water) and leave it to air-dry face down, caps off',
          'Replace the case regularly, at least every 1–3 months (with each new bottle is easiest)',
          'Keep it out of the bathroom if possible, away from toilet aerosols and water',
          'Topping up is fine for a day or two if the solution still looks clear',
          'Rinse the case with tap water and dry it with a towel',
        ],
        answers: [0, 1, 2, 3],
        why: {
          4: 'Topping off dilutes the disinfectant and lets microbes multiply; it was linked to the Acanthamoeba outbreak.',
          5: 'Tap water introduces Acanthamoeba; towels add fibres and microbes.',
        },
        good: 'Good: the case is the most contaminated thing in the routine.',
        bad: 'Never top off; rinse with solution, air-dry upside down; replace every 1–3 months; no tap water.',
        model: `<p>The case is often the most contaminated part of the system (biofilm). Empty, rinse with fresh solution, air-dry face down with caps off, replace every 1–3 months, never top off, never tap water.</p>`,
      },
    ],
  },

  // ------------------------------------------------------------------ 5. high myope RGP optics
  {
    id: 'p26-high-myope-rgp-optics', cat: 'rgp', source: 'Predicted · 2026 patterns', title: 'High myope in RGPs: tear lens, magnification and a lens that rides high',
    theme: 'Corneal vs refractive cyl · SAM-FAP · BOZR in mm · spectacle minification · lid attachment and lenticulars · night flare · material components · why not soft MPS',
    patient: '30 y/o software developer, −8.00 D myope. Soft lenses give "okay but not crisp" vision; specs make everything small. Keen on RGPs.',
    findings: 'Ks R 43.00 @ 180 / 44.00 @ 90 (1.00 D WTR). HVID 11.6 mm. Pupils 4 mm in room light, 6.5 mm in dim light. Normal lids.',
    spec: { R: [-8.0, -1.0, 180], L: [-8.0, -1.0, 180] },
    steps: [
      {
        phase: 'RGP', topic: 'rgp', type: 'mcq',
        q: '"Ks 43.00/44.00, Rx −8.00/−1.00 x180. Will a spherical RGP correct the cyl? Show me."',
        options: [
          'Yes. Corneal cyl is 1.00 D WTR; refractive cyl at the cornea is −0.82 D (−8.00 → −7.30, −9.00 → −8.12). They nearly match, so the astigmatism is corneal and the tear lens neutralises it, leaving about 0.20 D residual.',
          'No. A spherical RGP can only correct corneal cyl up to 0.50 D; above that you need a back toric.',
          'No. The refractive cyl is larger than the corneal cyl, so most of the astigmatism is lenticular and stays uncorrected.',
          'Yes, but only because the RGP flexes on the eye to take up the corneal shape, like a soft lens.',
        ],
        answer: 0,
        why: {
          1: 'Spherical RGPs handle corneal cyl up to about 2.00–2.50 D before rocking becomes a problem.',
          2: 'At the corneal plane the refractive cyl (0.82) is slightly less than the corneal cyl (1.00), so it\'s all corneal.',
          3: 'Flexure reduces the correction; you want a rigid lens that doesn\'t flex.',
        },
        good: 'Correct: vertex first, then compare corneal-plane cyl with K cyl.',
        bad: 'Vertex both meridians (−7.30, −8.12) → −0.82 DC at the cornea. Corneal cyl 1.00 → it\'s corneal, the tear lens fixes it.',
        model: `<p>Corneal-plane Rx: −8.00 → <b>−7.30</b>; −9.00 → <b>−8.12</b> → −7.30/−0.82 x180. Corneal toricity 1.00 D WTR. Refractive ≈ corneal → a <b>spherical RGP</b> corrects it via the tear lens; predicted residual ≈ 0.18 D ATR, too small to matter.</p>`,
      },
      {
        phase: 'RGP', topic: 'rgp', type: 'mcq',
        q: '"You fit 0.25 D steeper than flat K. What BOZR in mm, and what BVP?"',
        options: [
          'BOZR 43.25 D = 337.5 ÷ 43.25 = 7.80 mm. Steeper than K makes a +0.25 D tear lens (SAM: steeper add minus), so BVP = −7.30 − 0.25 = −7.55 → −7.50 D.',
          'BOZR 7.85 mm. Steeper than K makes a −0.25 D tear lens, so BVP = −7.30 + 0.25 = −7.05 → −7.00 D.',
          'BOZR 7.80 mm, BVP −7.30, because the tear lens is always plano when you fit within 0.50 D of K.',
          'BOZR 7.75 mm, BVP −8.25: always use the spectacle sphere plus the tear lens, no vertex correction for RGPs.',
        ],
        answer: 0,
        why: {
          1: '7.85 mm is flat K itself (43.00 D); and a steeper lens makes a plus tear lens, not minus.',
          2: 'Any BOZR different from K makes a tear lens: about 0.25 D for each 0.05 mm.',
          3: 'Always vertex to the cornea first: −8.00 becomes −7.30 at 12 mm.',
        },
        good: 'Yes: 7.80 mm, −7.50 D. SAM-FAP.',
        bad: 'r = 337.5 ÷ K. 43.25 D → 7.80 mm. Steeper fit → plus tear lens → add minus: −7.30 − 0.25 ≈ −7.50.',
        model: `<p><b>r (mm) = 337.5 ÷ K (D)</b>: 43.00 D = 7.85 mm; 43.25 D = <b>7.80 mm</b>. Rule of thumb: 0.05 mm ≈ 0.25 D. <b>SAM-FAP</b>: Steeper Add Minus, Flatter Add Plus. BVP = −7.30 (flat meridian, corneal plane) − 0.25 = −7.55 → <b>−7.50 D</b>. Check with an over-refraction anyway.</p>`,
      },
      {
        phase: 'Optics', topic: 'rx', type: 'mcq',
        q: '"Why does everything look small in her specs, and by about how much?"',
        options: [
          'A −8.00 D spectacle 12 mm in front of the eye minifies the retinal image: spectacle magnification ≈ 1 ÷ (1 − d·F) = 1 ÷ 1.096 ≈ 0.91, so about 9% smaller. A contact lens at the cornea removes most of that, so images look bigger and VA often improves.',
          'About 1% smaller: vertex distance only matters above ±12 D.',
          'About 25% smaller, because minification is roughly 3% per dioptre at any vertex distance.',
          'The image isn\'t smaller; minus lenses only make things look further away.',
        ],
        answer: 0,
        why: {
          1: 'At −8.00 D and 12 mm it\'s about 9%, very noticeable.',
          2: 'Roughly 1% per dioptre at 12 mm (often quoted 1.0–1.5%), not 3%.',
          3: 'Minus lenses genuinely minify the retinal image.',
        },
        good: 'Yes: ≈9% minification, removed by the CL.',
        bad: 'SM ≈ 1 ÷ (1 − dF) = 1 ÷ (1 + 0.012 × 8) ≈ 0.91: about 9% smaller.',
        model: `<p>Power-factor approximation: <b>SM ≈ 1 ÷ (1 − dF)</b> = 1 ÷ (1 + 0.096) = <b>0.912</b>, about <b>9% minification</b>. CLs sit at the cornea, so minification nearly disappears: bigger image, better VA, wider field, no prism when she looks off-axis. Trade-off: as a myope she needs <b>more accommodation and convergence</b> at near in CLs than in specs.</p>`,
      },
      {
        phase: 'Fit', topic: 'rgp', type: 'mcq',
        q: '"The lens sits high, tucked under the top lid, and moves with the blink. Is that a problem? And what if it rides too high?"',
        options: [
          'A high-minus lens has a thick edge that the upper lid grips: a lid-attachment fit, which is often desirable (comfortable, stable, good movement). If it rides too high and the optic zone clears the pupil, thin the edge with a plus-carrier lenticular, or flatten or enlarge the lens to change the lid interaction.',
          'Any lens under the top lid is too tight; steepen the BOZR by 0.20 mm.',
          'It means the lens is too small; increase the BOZR and add a minus carrier (myoflange) to thicken the edge.',
          'High-riding lenses cause 3 and 9 staining every time, so switch her straight back to soft lenses.',
        ],
        answer: 0,
        why: {
          1: 'Lid attachment is a fitting philosophy, not a sign of tightness; steepening rarely helps a high-rider.',
          2: 'A minus carrier thickens the edge and increases lid grip; that\'s the fix for a LOW-riding (usually plus) lens.',
          3: 'Lid attachment usually reduces 3 and 9 staining, because the lens moves well with the blink.',
        },
        good: 'Yes: thick minus edge → lid attachment; plus carrier to reduce it.',
        bad: 'High-minus edges are thick: the upper lid grips them. Too high? Thin the edge (plus-carrier lenticular). A minus carrier is for low-riders.',
        model: `<p>Thick minus edges are gripped by the upper lid → <b>lid-attachment fit</b>, often ideal. Too high (pupil uncovered, flare, superior bearing): <b>plus-carrier lenticular</b> to thin the edge, adjust the edge lift, or change diameter. A <b>minus carrier (myoflange)</b> does the opposite: it's for high-plus lenses that drop low.</p>`,
      },
      {
        phase: 'Fit', topic: 'rgp', type: 'multi',
        q: '"She notices flare around lights at night. What could cause it, and what would you change?" Select all that apply.',
        options: [
          'Optic zone too small for her 6.5 mm dim-light pupil: increase BOZD (often with TD)',
          'Decentred lens: the pupil sees the optic zone edge or the periphery',
          'A high lenticular junction crossing the pupil: enlarge the optic',
          'Lens deposits or poor wetting scattering light: clean or replace, check the care regime',
          'Fit a flatter BOZR by 0.50 mm without changing anything else',
          'Increase the centre thickness to stop the lens flexing at night',
        ],
        answers: [0, 1, 2, 3],
        why: {
          4: 'A big flattening would decentre the lens and make flare worse.',
          5: 'Flexure is a daytime optics issue; centre thickness isn\'t the cause of night flare.',
        },
        good: 'Good: optic zone, centration, junction, surface.',
        bad: 'Night flare = the pupil sees past the optic zone (too small, decentred, junction) or through a dirty surface.',
        model: `<p>Flare means the dilated pupil sees beyond the optic zone or through a scattering surface. Fix: <b>larger BOZD</b> (and TD), better <b>centration</b>, avoid a <b>lenticular junction</b> over the pupil, and keep the surface <b>clean and wettable</b>.</p>`,
      },
      {
        phase: 'Materials', topic: 'materials', type: 'match',
        q: '"Fluorosilicone acrylate: what does each component do?" Match each one.',
        rows: [
          { label: 'Silicone (siloxane)', options: ['Raises oxygen permeability (Dk)', 'Improves deposit resistance and wettability, and adds some Dk', 'Gives rigidity, stability and good optics', 'Counteracts silicone\'s hydrophobic surface'], answer: 0 },
          { label: 'Fluorine', options: ['Raises oxygen permeability (Dk)', 'Improves deposit resistance and wettability, and adds some Dk', 'Gives rigidity, stability and good optics', 'Counteracts silicone\'s hydrophobic surface'], answer: 1 },
          { label: 'Methyl methacrylate (MMA)', options: ['Raises oxygen permeability (Dk)', 'Improves deposit resistance and wettability, and adds some Dk', 'Gives rigidity, stability and good optics', 'Counteracts silicone\'s hydrophobic surface'], answer: 2 },
          { label: 'Wetting agent (e.g. methacrylic acid)', options: ['Raises oxygen permeability (Dk)', 'Improves deposit resistance and wettability, and adds some Dk', 'Gives rigidity, stability and good optics', 'Counteracts silicone\'s hydrophobic surface'], answer: 3 },
        ],
        good: 'All four. Then: more silicone = more Dk but more flexure, deposits and fragility.',
        bad: 'Silicone = Dk; fluorine = deposit resistance (and some Dk); MMA = rigidity and optics; wetting agent = wettability.',
        model: `<p><b>Silicone</b>: Dk ↑, but hydrophobic, lipid-attracting, softer (flexure, scratching). <b>Fluorine</b>: deposit resistance, wettability, some Dk. <b>MMA</b>: rigidity, machinability, optics. <b>Wetting agents</b> (e.g. methacrylic acid, NVP): offset silicone's hydrophobicity (some, like MAA, add negative charge that attracts protein). Higher-Dk materials trade off flexure and durability.</p>`,
      },
      {
        phase: 'Care', topic: 'care', type: 'mcq',
        q: '"Why can\'t she just use her old soft lens MPS on the RGP, or an RGP solution on soft lenses?"',
        options: [
          'RGP systems have stronger (sometimes abrasive) cleaners and viscous conditioners/wetting agents designed for rigid, hydrophobic-prone surfaces. Soft MPS may not wet or condition the RGP well. Going the other way, some RGP preservatives (e.g. benzalkonium chloride, chlorhexidine) bind into soft lenses and cause toxicity, and abrasive cleaners damage them.',
          'They are the same chemicals with different labels; it\'s purely marketing.',
          'Soft lens MPS dissolves RGP materials, which are made of the same polymer as soft lenses.',
          'RGP solutions contain no disinfectant, so they\'re only for storage.',
        ],
        answer: 0,
        why: {
          1: 'Formulations genuinely differ: wetting agents, cleaners, viscosity, preservatives.',
          2: 'RGPs aren\'t dissolved by MPS; MPS just doesn\'t wet or condition them as well.',
          3: 'RGP conditioning solutions disinfect (e.g. Boston Advance conditioning solution).',
        },
        good: 'Yes: purpose-made for each surface.',
        bad: 'RGP systems: stronger cleaners, wetting/cushioning; their preservatives can bind into soft lenses and cause toxicity.',
        model: `<p>RGP: <b>Boston Advance</b> (cleaner + conditioning solution), <b>Boston Simplus</b> or <b>Menicare Plus</b> (one bottle), weekly protein remover. Soft MPS lacks the viscous wetting layer an RGP needs. RGP preservatives such as <b>benzalkonium chloride</b> and <b>chlorhexidine</b> concentrate in soft lenses → toxicity. Peroxide (AOSEPT Plus) suits both.</p>`,
      },
    ],
  },
);
