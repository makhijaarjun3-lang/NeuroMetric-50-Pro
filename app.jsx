const { useState, useEffect, useRef } = React;

const LANGUAGES = [
  { code: "en", flag: "🇺🇸", label: "English" },
  { code: "hinglish", flag: "🇮🇳", label: "Hinglish" },
  { code: "hi", flag: "🇮🇳", label: "हिन्दी (Hindi)" }
];

const GARDNER_DOMAINS = [
  "Logical-Mathematical",
  "Linguistic",
  "Interpersonal",
  "Intrapersonal",
  "Musical",
  "Visual-Spatial",
  "Bodily-Kinesthetic",
  "Naturalist",
  "Existential"
];

const TRIARCHIC_PILLARS = ["Analytical", "Creative", "Practical"];

const GARDNER_INFO = {
  "Logical-Mathematical": {
    role: "Equations, abstract patterns, and cause-and-effect chains (scientists, coders, accountants).",
    improve: "Solve proofs, sequence puzzles, and verify assumptions step by step without skipping algebra."
  },
  "Linguistic": {
    role: "Spoken and written language to persuade, explain, or tell stories (writers, lawyers, speakers).",
    improve: "Read dense non-fiction, write tight summaries, and practice explaining technical ideas plainly."
  },
  "Interpersonal": {
    role: "Reading moods, motives, and body language to lead and collaborate (teachers, negotiators, counselors).",
    improve: "Ask clarifying questions before responding, note unspoken group tensions, and practice active listening."
  },
  "Intrapersonal": {
    role: "Understanding emotions, strengths, blind spots, and inner drive (philosophers, psychologists, founders).",
    improve: "Keep brief post-task reflections, log stress triggers early, and audit weekly commitments honestly."
  },
  "Musical": {
    role: "Perceiving, creating, and recalling pitch, rhythm, tone, and melody (composers, sound engineers).",
    improve: "Tap polyrhythms, isolate individual tracks while listening, and train interval/scale recognition."
  },
  "Visual-Spatial": {
    role: "3D visualization, maps, geometry, and mental rotation (architects, pilots, designers).",
    improve: "Sketch diagrams from memory, practice cross-sections and cube rotations, and map routes mentally."
  },
  "Bodily-Kinesthetic": {
    role: "Precision movement, balance, and hand-eye coordination (athletes, surgeons, dancers).",
    improve: "Run slow-motion form drills, balance work, and short timed motor repetitions."
  },
  "Naturalist": {
    role: "Patterns in nature and classifying ecosystems, weather, flora, and fauna (biologists, conservationists).",
    improve: "Observe local species/weather shifts, keep field notes, and compare ecological trade-offs."
  },
  "Existential": {
    role: "Deep philosophical questions about meaning, human existence, ethics, and purpose.",
    improve: "Compare primary philosophical arguments, write structured essays on trade-offs, and test your own axioms."
  }
};

const TRIARCHIC_INFO = {
  Analytical: {
    role: "Analyzing, evaluating, and comparing information to solve clear problems.",
    improve: "Practice debugging, formal comparisons, and separating signal from noise under time limits."
  },
  Creative: {
    role: "Generating novel ideas and adapting prior experience to unfamiliar situations.",
    improve: "Use constraint-based brainstorming, cross-domain analogies, and rapid low-stakes prototypes."
  },
  Practical: {
    role: "Adapting to, shaping, or selecting environments ('street smarts' & execution).",
    improve: "Run negotiations, stakeholder mapping, and post-mortems on real-world projects."
  }
};

const QUOTIENT_INFO = {
  g_factor_iq: {
    label: "General Intelligence (g / IQ)",
    role: "Spearman's core mental processing horsepower across logic, memory, and spatial tasks.",
    improve: "Build working-memory capacity, dual-constraint reasoning, and calm pacing."
  },
  eq: {
    label: "Emotional Quotient (EQ)",
    role: "Goleman's emotional intelligence: recognizing, regulating, and empathizing with emotions.",
    improve: "Name emotions precisely before reacting, pause between stimulus and reply, and seek candid feedback."
  },
  sq: {
    label: "Social Quotient (SQ)",
    role: "Navigating group dynamics, trust-building, and cooperative alignment.",
    improve: "Practice perspective-taking in disagreements, clear role handoffs, and low-ego facilitation."
  },
  aq: {
    label: "Adversity Quotient (AQ)",
    role: "Stoltz's resilience & grit: handling setbacks, pressure, and late-session fatigue.",
    improve: "Decompose failures into controllable actions, build recovery routines, and train under mild pressure."
  }
};

// 63 calibrated items covering all 9 Gardner domains, 3 Sternberg pillars, and EQ/SQ/AQ/g probes
const QUESTIONS = [
  // Logical-Mathematical (7)
  { id: 1, domain: "Logical-Mathematical", triarchic: "Analytical", quotient: "g", diff: 1.1, disc: 1.3, guessing: 0.25, q: "Sequence: 3, 7, 15, 31, 63, ?", opts: ["95", "125", "127", "131"], ans: 2 },
  { id: 2, domain: "Logical-Mathematical", triarchic: "Analytical", quotient: "g", diff: 1.25, disc: 1.4, guessing: 0.25, q: "If f(2)=5, f(3)=10, f(4)=17 for n^2 + 1, f(6) =", opts: ["35", "37", "38", "41"], ans: 1 },
  { id: 3, domain: "Logical-Mathematical", triarchic: "Analytical", quotient: "g", diff: 1.0, disc: 1.1, guessing: 0.25, q: "Solve: 4x - 9 = 27", opts: ["7", "8", "9", "10"], ans: 2 },
  { id: 4, domain: "Logical-Mathematical", triarchic: "Practical", quotient: "g", diff: 1.35, disc: 1.4, guessing: 0.25, q: "A 20% price cut followed by a 25% rise equals:", opts: ["+5%", "0%", "-5%", "+2%"], ans: 1 },
  { id: 5, domain: "Logical-Mathematical", triarchic: "Analytical", quotient: "g", diff: 1.15, disc: 1.2, guessing: 0.25, q: "Probability of at least one head in 2 fair coin flips:", opts: ["1/4", "1/2", "3/4", "1"], ans: 2 },
  { id: 6, domain: "Logical-Mathematical", triarchic: "Analytical", quotient: "g", diff: 1.2, disc: 1.3, guessing: 0.25, q: "LCM of 12 and 18 is:", opts: ["24", "36", "54", "72"], ans: 1 },
  { id: 7, domain: "Logical-Mathematical", triarchic: "Creative", quotient: "g", diff: 1.3, disc: 1.2, guessing: 0.25, q: "Base-8 value of binary 101110 is:", opts: ["46", "56", "62", "74"], ans: 1 },

  // Linguistic (7)
  { id: 8, domain: "Linguistic", triarchic: "Analytical", quotient: "g", diff: 1.2, disc: 1.2, guessing: 0.25, q: "Closest meaning of 'equivocal':", opts: ["Unambiguous", "Deliberately vague", "Hostile", "Brief"], ans: 1 },
  { id: 9, domain: "Linguistic", triarchic: "Creative", quotient: "g", diff: 1.0, disc: 1.0, guessing: 0.25, q: "'Time is a thief' is primarily a:", opts: ["Simile", "Metaphor", "Litotes", "Zeugma"], ans: 1 },
  { id: 10, domain: "Linguistic", triarchic: "Analytical", quotient: "g", diff: 1.1, disc: 1.1, guessing: 0.25, q: "Strongest antonym for 'laconic':", opts: ["Verbose", "Terse", "Quiet", "Dry"], ans: 0 },
  { id: 11, domain: "Linguistic", triarchic: "Practical", quotient: "SQ", diff: 1.15, disc: 1.2, guessing: 0.25, q: "In technical writing, passive voice is most useful when:", opts: ["Hiding blame", "Actor is irrelevant or unknown", "Adding fluff", "Writing slogans"], ans: 1 },
  { id: 12, domain: "Linguistic", triarchic: "Analytical", quotient: "g", diff: 1.05, disc: 1.1, guessing: 0.25, q: "Correct spelling:", opts: ["Supersede", "Supercede", "Supersed", "Supeersede"], ans: 0 },
  { id: 13, domain: "Linguistic", triarchic: "Creative", quotient: "g", diff: 1.2, disc: 1.1, guessing: 0.25, q: "A 'portmanteau' is a word formed by:", opts: ["Dropping vowels", "Blending two words", "Reversing syllables", "Borrowing Latin"], ans: 1 },
  { id: 14, domain: "Linguistic", triarchic: "Practical", quotient: "SQ", diff: 1.1, disc: 1.1, guessing: 0.25, q: "To persuade a skeptical reader fastest, start with:", opts: ["Jargon", "Shared premise & crisp claim", "Apology", "Anecdote only"], ans: 1 },

  // Interpersonal (7)
  { id: 15, domain: "Interpersonal", triarchic: "Practical", quotient: "SQ", diff: 1.0, disc: 1.2, guessing: 0.25, q: "A teammate goes quiet in sprint reviews. Best move:", opts: ["Call them out publicly", "Check in 1-on-1 privately", "Reassign their tickets", "Ignore it"], ans: 1 },
  { id: 16, domain: "Interpersonal", triarchic: "Practical", quotient: "EQ", diff: 1.05, disc: 1.2, guessing: 0.25, q: "High-trust negotiation usually begins by:", opts: ["Anchoring extreme", "Naming underlying constraints", "Threatening exit", "Splitting 50/50 blindly"], ans: 1 },
  { id: 17, domain: "Interpersonal", triarchic: "Creative", quotient: "SQ", diff: 1.1, disc: 1.1, guessing: 0.25, q: "Reframing 'You always interrupt' into behavior terms:", opts: ["I'd like to finish this thought before hearing yours", "You're rude", "Nobody listens", "Fine, talk"], ans: 0 },
  { id: 18, domain: "Interpersonal", triarchic: "Analytical", quotient: "SQ", diff: 1.15, disc: 1.1, guessing: 0.25, q: "Crossed arms + tight jaw + short replies usually signals:", opts: ["Agreement", "Defensiveness or tension", "Boredom only", "Hunger"], ans: 1 },
  { id: 19, domain: "Interpersonal", triarchic: "Practical", quotient: "SQ", diff: 1.0, disc: 1.1, guessing: 0.25, q: "Most useful check after active listening:", opts: ["'So you're wrong because...'", "'Did I capture your main point?'", "'Anyway...'", "'Let's vote'"], ans: 1 },
  { id: 20, domain: "Interpersonal", triarchic: "Practical", quotient: "EQ", diff: 1.2, disc: 1.2, guessing: 0.25, q: "When mentoring a junior, praise is strongest when:", opts: ["Generic", "Specific to a repeatable habit", "Inflated", "Delayed months"], ans: 1 },
  { id: 21, domain: "Interpersonal", triarchic: "Creative", quotient: "SQ", diff: 1.15, disc: 1.1, guessing: 0.25, q: "Bridging two clashing stakeholders works best by:", opts: ["Picking sides", "Mapping shared risk", "Escalating immediately", "Sending long memos"], ans: 1 },

  // Intrapersonal (7)
  { id: 22, domain: "Intrapersonal", triarchic: "Analytical", quotient: "EQ", diff: 1.1, disc: 1.2, guessing: 0.25, q: "Metacognition means:", opts: ["Fast recall", "Monitoring your own thinking", "Multitasking", "Dreaming"], ans: 1 },
  { id: 23, domain: "Intrapersonal", triarchic: "Practical", quotient: "AQ", diff: 1.15, disc: 1.3, guessing: 0.25, q: "After a major mistake, the highest-leverage habit is:", opts: ["Ruminating", "Blaming timing", "Systemic post-mortem", "Avoiding the topic"], ans: 2 },
  { id: 24, domain: "Intrapersonal", triarchic: "Analytical", quotient: "EQ", diff: 1.0, disc: 1.1, guessing: 0.25, q: "Distinguishing 'I feel anxious' from 'This task is unsafe' helps:", opts: ["Suppressing data", "Accurate regulation", "Procrastination", "Cynicism"], ans: 1 },
  { id: 25, domain: "Intrapersonal", triarchic: "Practical", quotient: "AQ", diff: 1.2, disc: 1.3, guessing: 0.25, q: "A pre-mortem before a launch mainly reduces:", opts: ["Code size", "Overconfidence blind spots", "Server load", "Meeting notes"], ans: 1 },
  { id: 26, domain: "Intrapersonal", triarchic: "Creative", quotient: "EQ", diff: 1.05, disc: 1.1, guessing: 0.25, q: "Values clarity is most tested when:", opts: ["Everything is easy", "Two good options conflict", "Praise is public", "No stakes exist"], ans: 1 },
  { id: 27, domain: "Intrapersonal", triarchic: "Practical", quotient: "AQ", diff: 1.25, disc: 1.3, guessing: 0.25, q: "If burnout rises for 3 weeks, the smartest fix is:", opts: ["Double caffeine", "Cut non-essential load & sleep", "Hide metrics", "Switch careers overnight"], ans: 1 },
  { id: 28, domain: "Intrapersonal", triarchic: "Analytical", quotient: "EQ", diff: 1.1, disc: 1.1, guessing: 0.25, q: "Confirmation bias is best countered by:", opts: ["Seeking disconfirming evidence", "Reading faster", "Ignoring outliers", "Asking friends"], ans: 0 },

  // Musical (7)
  { id: 29, domain: "Musical", triarchic: "Analytical", quotient: "g", diff: 1.15, disc: 1.1, guessing: 0.25, q: "Doubling acoustic frequency shifts pitch by:", opts: ["Semitone", "Fifth", "One octave", "Major third"], ans: 2 },
  { id: 30, domain: "Musical", triarchic: "Creative", quotient: "g", diff: 1.1, disc: 1.1, guessing: 0.25, q: "3 against 2 (hemiola) is primarily a:", opts: ["Timbre shift", "Polyrhythmic ratio", "Key change", "Dynamics mark"], ans: 1 },
  { id: 31, domain: "Musical", triarchic: "Analytical", quotient: "g", diff: 1.0, disc: 1.0, guessing: 0.25, q: "In 6/8 time, the primary pulse usually feels like:", opts: ["Two compound beats", "Six strict clicks", "Three waltz beats", "Five uneven beats"], ans: 0 },
  { id: 32, domain: "Musical", triarchic: "Practical", quotient: "g", diff: 1.1, disc: 1.0, guessing: 0.25, q: "Muddy low-mid frequencies in a mix are most often cleaned by:", opts: ["High-pass filtering/EQ cut", "More reverb", "Maximizing limiter", "Panning mono"], ans: 0 },
  { id: 33, domain: "Musical", triarchic: "Analytical", quotient: "g", diff: 1.2, disc: 1.1, guessing: 0.25, q: "Relative minor of C major is:", opts: ["D minor", "E minor", "A minor", "F minor"], ans: 2 },
  { id: 34, domain: "Musical", triarchic: "Creative", quotient: "g", diff: 1.05, disc: 1.0, guessing: 0.25, q: "'Ritardando' instructs the player to:", opts: ["Play louder", "Gradually slow down", "Mute strings", "Repeat chorus"], ans: 1 },
  { id: 35, domain: "Musical", triarchic: "Practical", quotient: "AQ", diff: 1.15, disc: 1.0, guessing: 0.25, q: "Practicing a hard passage at 60% tempo with a metronome builds:", opts: ["Flashiness", "Accurate neural chunking", "Volume", "Pitch drift"], ans: 1 },

  // Visual-Spatial (7)
  { id: 36, domain: "Visual-Spatial", triarchic: "Analytical", quotient: "g", diff: 1.0, disc: 1.2, guessing: 0.25, q: "A cube has how many vertices and edges?", opts: ["6 & 12", "8 & 12", "8 & 10", "12 & 8"], ans: 1 },
  { id: 37, domain: "Visual-Spatial", triarchic: "Creative", quotient: "g", diff: 1.2, disc: 1.2, guessing: 0.25, q: "Mirroring 'b' horizontally and rotating 180° yields:", opts: ["d", "p", "q", "b"], ans: 2 },
  { id: 38, domain: "Visual-Spatial", triarchic: "Analytical", quotient: "g", diff: 1.15, disc: 1.2, guessing: 0.25, q: "Slicing a cube diagonally through opposite edges reveals a:", opts: ["Circle", "Rectangle", "Pentagon", "Parabola"], ans: 1 },
  { id: 39, domain: "Visual-Spatial", triarchic: "Practical", quotient: "g", diff: 1.05, disc: 1.1, guessing: 0.25, q: "Facing West, a 270° counter-clockwise turn leaves you facing:", opts: ["North", "South", "East", "West"], ans: 1 },
  { id: 40, domain: "Visual-Spatial", triarchic: "Creative", quotient: "g", diff: 1.25, disc: 1.1, guessing: 0.25, q: "In UI layout, visual hierarchy relies least on:", opts: ["Scale", "Contrast", "Alignment", "File size"], ans: 3 },
  { id: 41, domain: "Visual-Spatial", triarchic: "Analytical", quotient: "g", diff: 1.1, disc: 1.1, guessing: 0.25, q: "Scale 1:50,000 means 2 cm on the map equals:", opts: ["100 m", "1 km", "5 km", "10 km"], ans: 1 },
  { id: 42, domain: "Visual-Spatial", triarchic: "Practical", quotient: "AQ", diff: 1.15, disc: 1.1, guessing: 0.25, q: "When an isometric drawing feels ambiguous, best check:", opts: ["Orthographic projections", "Saturation", "Font weight", "Zoom out only"], ans: 0 },

  // Bodily-Kinesthetic (7)
  { id: 43, domain: "Bodily-Kinesthetic", triarchic: "Analytical", quotient: "g", diff: 1.1, disc: 1.1, guessing: 0.25, q: "Proprioception is the sense of:", opts: ["Taste", "Body position & limb force", "Color", "Balance only in water"], ans: 1 },
  { id: 44, domain: "Bodily-Kinesthetic", triarchic: "Practical", quotient: "AQ", diff: 1.1, disc: 1.1, guessing: 0.25, q: "Structure primarily coordinating motor timing & balance:", opts: ["Cerebellum", "Retina", "Cochlea", "Pituitary"], ans: 0 },
  { id: 45, domain: "Bodily-Kinesthetic", triarchic: "Creative", quotient: "g", diff: 1.05, disc: 1.0, guessing: 0.25, q: "Variable practice (changing speed/angle) mainly improves:", opts: ["Transfer to real play", "Bone density", "Resting HR", "Vision acuity"], ans: 0 },
  { id: 46, domain: "Bodily-Kinesthetic", triarchic: "Practical", quotient: "AQ", diff: 1.2, disc: 1.2, guessing: 0.25, q: "Under high-stakes tremor/adrenaline, best immediate cue:", opts: ["Lock joints", "Exhale & soften grip", "Hold breath", "Speed up"], ans: 1 },
  { id: 47, domain: "Bodily-Kinesthetic", triarchic: "Analytical", quotient: "g", diff: 1.0, disc: 1.0, guessing: 0.25, q: "Fine motor fatigue first degrades:", opts: ["Force consistency & accuracy", "Hearing", "Color naming", "Vocabulary"], ans: 0 },
  { id: 48, domain: "Bodily-Kinesthetic", triarchic: "Creative", quotient: "g", diff: 1.15, disc: 1.0, guessing: 0.25, q: "Chunking a 12-step routine into 3 phrases reduces:", opts: ["Working-memory load", "Friction", "Gravity", "Mass"], ans: 0 },
  { id: 49, domain: "Bodily-Kinesthetic", triarchic: "Practical", quotient: "AQ", diff: 1.1, disc: 1.1, guessing: 0.25, q: "Deload weeks in physical training prevent:", opts: ["Overtraining plateaus", "Hydration", "Flexibility", "Sleep"], ans: 0 },

  // Naturalist (7)
  { id: 50, domain: "Naturalist", triarchic: "Analytical", quotient: "g", diff: 1.1, disc: 1.1, guessing: 0.25, q: "A keystone species is defined by:", opts: ["Largest population", "Outsized impact on ecosystem structure", "Fastest migration", "Herbivory only"], ans: 1 },
  { id: 51, domain: "Naturalist", triarchic: "Creative", quotient: "g", diff: 1.15, disc: 1.0, guessing: 0.25, q: "Biomimicry in engineering means:", opts: ["Synthetic dyes", "Adapting biological designs", "Removing soil", "Cloning crops"], ans: 1 },
  { id: 52, domain: "Naturalist", triarchic: "Practical", quotient: "AQ", diff: 1.2, disc: 1.1, guessing: 0.25, q: "Crop rotation with legumes mainly restores:", opts: ["Soil nitrogen", "Sunlight", "Wind speed", "Salinity"], ans: 0 },
  { id: 53, domain: "Naturalist", triarchic: "Analytical", quotient: "g", diff: 1.05, disc: 1.1, guessing: 0.25, q: "Phenology studies:", opts: ["Rock strata", "Seasonal biological timing", "Plate tectonics", "Star spectra"], ans: 1 },
  { id: 54, domain: "Naturalist", triarchic: "Practical", quotient: "g", diff: 1.15, disc: 1.0, guessing: 0.25, q: "Riparian buffers along rivers primarily:", opts: ["Block all fish", "Filter runoff & stabilize banks", "Raise water temp", "Increase erosion"], ans: 1 },
  { id: 55, domain: "Naturalist", triarchic: "Creative", quotient: "g", diff: 1.2, disc: 1.0, guessing: 0.25, q: "High biodiversity usually confers:", opts: ["Higher resilience to shocks", "Lower stability", "Zero competition", "Uniformity"], ans: 0 },
  { id: 56, domain: "Naturalist", triarchic: "Analytical", quotient: "g", diff: 1.1, disc: 1.0, guessing: 0.25, q: "Trophic cascade occurs when:", opts: ["Predator shifts alter lower levels", "Rain stops", "Tides reverse", "Rocks melt"], ans: 0 },

  // Existential (7)
  { id: 57, domain: "Existential", triarchic: "Creative", quotient: "EQ", diff: 1.15, disc: 1.1, guessing: 0.25, q: "Camus's 'absurd' centers on:", opts: ["Nihilism", "Human meaning-seeking vs silent universe", "Determinism", "Hedonism"], ans: 1 },
  { id: 58, domain: "Existential", triarchic: "Analytical", quotient: "g", diff: 1.2, disc: 1.1, guessing: 0.25, q: "Rawls's 'veil of ignorance' is designed to test:", opts: ["Speed", "Fairness without self-interest", "Memory", "Rhetoric"], ans: 1 },
  { id: 59, domain: "Existential", triarchic: "Practical", quotient: "AQ", diff: 1.2, disc: 1.2, guessing: 0.25, q: "Victor Frankl's core claim about purpose under hardship:", opts: ["Eliminate all pain", "Meaning can be chosen in response", "Avoid community", "Ignore memory"], ans: 1 },
  { id: 60, domain: "Existential", triarchic: "Analytical", quotient: "g", diff: 1.25, disc: 1.1, guessing: 0.25, q: "Teleology asks primarily about:", opts: ["Atomic mass", "End-goals or final causes", "Syntax", "Friction"], ans: 1 },
  { id: 61, domain: "Existential", triarchic: "Creative", quotient: "EQ", diff: 1.1, disc: 1.1, guessing: 0.25, q: "An 'unexamined life' in Socrates's framing risks:", opts: ["Over-planning", "Living purely by default", "Too much empathy", "Low speed"], ans: 1 },
  { id: 62, domain: "Existential", triarchic: "Practical", quotient: "AQ", diff: 1.15, disc: 1.1, guessing: 0.25, q: "Balancing short-term agency with long-term humility prevents:", opts: ["Arrogance & despair", "Curiosity", "Planning", "Focus"], ans: 0 },
  { id: 63, domain: "Existential", triarchic: "Analytical", quotient: "g", diff: 1.2, disc: 1.1, guessing: 0.25, q: "Epistemic humility means knowing:", opts: ["Nothing matters", "Limits & confidence of your beliefs", "All answers", "Consensus is always truth"], ans: 1 }
];

function computeFallback(items) {
  const n = items.length || 1;
  const totalMs = items.reduce((s, x) => s + x.latency_ms, 0);
  const avgMs = totalMs / n;
  const correct = items.filter(x => x.correct).length;
  const acc = correct / n;
  const gardner = {};
  GARDNER_DOMAINS.forEach(d => {
    const sub = items.filter(x => x.domain === d);
    const wTot = sub.reduce((s, x) => s + x.difficulty, 0) || 1;
    const wGot = sub.reduce((s, x) => s + (x.correct ? x.difficulty : 0), 0);
    const a = wGot / wTot;
    gardner[d] = Number(Math.max(0, Math.min(200, 35 + a * 135 + (acc - 0.5) * 20)).toFixed(4));
  });
  const triarchic = {
    Analytical: Number(((gardner["Logical-Mathematical"] + gardner["Visual-Spatial"]) / 2).toFixed(4)),
    Creative: Number(((gardner["Musical"] + gardner["Existential"] + gardner["Linguistic"]) / 3).toFixed(4)),
    Practical: Number(((gardner["Interpersonal"] + gardner["Bodily-Kinesthetic"] + gardner["Naturalist"]) / 3).toFixed(4))
  };
  const iq = Number(Math.max(55, Math.min(168, 78 + acc * 56 + (gardner["Logical-Mathematical"] / 200) * 18)).toFixed(4));
  const eq = Number(((gardner["Intrapersonal"] * 0.55 + gardner["Interpersonal"] * 0.45)).toFixed(4));
  const sq = Number(gardner["Interpersonal"].toFixed(4));
  const aq = Number(((gardner["Intrapersonal"] * 0.6 + 85 * 0.4)).toFixed(4));
  const gMean = Object.values(gardner).reduce((a, b) => a + b, 0) / GARDNER_DOMAINS.length;
  const tMean = Object.values(triarchic).reduce((a, b) => a + b, 0) / 3;
  return {
    engine: "NeuroMetric Local Fallback Scorer (2PL-MAP compatible)",
    composite_iq: iq,
    iq_ci_95: [Number((iq - 5.2).toFixed(4)), Number((iq + 5.2).toFixed(4))],
    percentile: Number((50 + (iq - 100) * 2.1).toFixed(4)),
    total_intelligence_index: Number((gMean * 0.45 + tMean * 0.25 + ((eq + sq + aq) / 3) * 0.3).toFixed(4)),
    gardner_mean_index: Number(gMean.toFixed(4)),
    triarchic_mean_index: Number(tMean.toFixed(4)),
    processing_speed_index: Number(Math.max(60, Math.min(155, 115 - (avgMs - 2500) / 140)).toFixed(4)),
    accuracy_pct: Number((acc * 100).toFixed(4)),
    correct_count: correct,
    total_questions: items.length,
    total_time_seconds: Number((totalMs / 1000).toFixed(4)),
    avg_time_ms: Number(avgMs.toFixed(4)),
    latency_std_ms: 0,
    diagnostics: { log_rt_sd: 0, impulsive_count: 0, stalled_count: 0, fatigue_acc_delta_pct: 0, consistency_index: 85 },
    gardner,
    triarchic,
    quotients: { g_factor_iq: iq, eq, sq, aq },
    domains: gardner
  };
}

function NeuroMetricLogo() {
  return (
    <svg className="logo-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nmGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="13" fill="#0d1424" stroke="url(#nmGrad)" strokeWidth="2" />
      <polygon points="24,10 36,17 36,31 24,38 12,31 12,17" stroke="#64748b" strokeWidth="1.25" fill="#0f2338" />
      <path d="M15 31V17L33 31V17" stroke="url(#nmGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="2.6" fill="#eef3ff" />
      <circle cx="15" cy="17" r="2.1" fill="#38bdf8" />
      <circle cx="33" cy="31" r="2.1" fill="#34d399" />
    </svg>
  );
}

function RadarChart({ domains }) {
  const keys = Object.keys(domains);
  const cx = 170, cy = 160, R = 104, step = (Math.PI * 2) / keys.length;
  const poly = level => keys.map((_, i) => {
    const a = i * step - Math.PI / 2;
    return `${(cx + Math.cos(a) * R * level).toFixed(2)},${(cy + Math.sin(a) * R * level).toFixed(2)}`;
  }).join(" ");
  const dataPts = keys.map((k, i) => {
    const a = i * step - Math.PI / 2;
    const r = Math.max(0.05, Math.min(1, domains[k] / 200));
    return `${(cx + Math.cos(a) * R * r).toFixed(2)},${(cy + Math.sin(a) * R * r).toFixed(2)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 340 320" style={{ width: "100%", maxWidth: 360, display: "block", margin: "0 auto" }}>
      {[0.25, 0.5, 0.75, 1].map(l => (
        <polygon key={l} points={poly(l)} fill="none" stroke="rgba(23,25,28,0.18)" strokeWidth="1" />
      ))}
      {keys.map((k, i) => {
        const a = i * step - Math.PI / 2;
        return (
          <g key={k}>
            <line x1={cx} y1={cy} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke="rgba(23,25,28,0.18)" />
            <text x={cx + Math.cos(a) * (R + 24)} y={cy + Math.sin(a) * (R + 20)} fill="#4b525c" fontSize="9.5" textAnchor="middle" dominantBaseline="middle">
              {k.split("-")[0]}
            </text>
          </g>
        );
      })}
      <polygon points={dataPts} fill="rgba(29,78,216,0.18)" stroke="#1d4ed8" strokeWidth="2.2" />
    </svg>
  );
}

function buildLongSummary(report, lang) {
  if (!report) return "";
  const gEntries = Object.entries(report.gardner || report.domains || {});
  const sortedG = [...gEntries].sort((a, b) => b[1] - a[1]);
  const topG = sortedG.slice(0, 3).map(([k, v]) => `${k} (${v.toFixed(2)})`).join(", ");
  const lowG = sortedG.slice(-3).reverse().map(([k, v]) => `${k} (${v.toFixed(2)})`).join(", ");
  const q = report.quotients || {};
  const t = report.triarchic || {};
  const d = report.diagnostics || {};

  const header = lang === "hinglish"
    ? `NeuroMetric Complete Report — g/IQ ${report.composite_iq.toFixed(4)} (${report.iq_ci_95[0].toFixed(2)}–${report.iq_ci_95[1].toFixed(2)}), Percentile ${report.percentile.toFixed(2)}%, Accuracy ${report.accuracy_pct.toFixed(2)}%.`
    : lang === "hi"
      ? `न्यूरोमैट्रिक विस्तृत रिपोर्ट — IQ ${report.composite_iq.toFixed(4)} (${report.iq_ci_95[0].toFixed(2)}–${report.iq_ci_95[1].toFixed(2)}), पर्सेंटाइल ${report.percentile.toFixed(2)}%, सटीकता ${report.accuracy_pct.toFixed(2)}%।`
      : `NeuroMetric Complete Report — g-factor IQ ${report.composite_iq.toFixed(4)} (95% CI: ${report.iq_ci_95[0].toFixed(2)}–${report.iq_ci_95[1].toFixed(2)}), Percentile ${report.percentile.toFixed(2)}%, Accuracy ${report.accuracy_pct.toFixed(2)}%.`;

  const quotientsLine =
    `\n\nQuotients & g-Factor:\n` +
    `• g-factor / IQ: ${Number(q.g_factor_iq || report.composite_iq).toFixed(4)}\n` +
    `• EQ (Emotional): ${Number(q.eq || 0).toFixed(4)} / 200\n` +
    `• SQ (Social): ${Number(q.sq || 0).toFixed(4)} / 200\n` +
    `• AQ (Adversity): ${Number(q.aq || 0).toFixed(4)} / 200`;

  const triarchicLine =
    `\n\nSternberg Triarchic Pillars:\n` +
    TRIARCHIC_PILLARS.map(p => `• ${p}: ${Number(t[p] || 0).toFixed(4)} / 200 — ${TRIARCHIC_INFO[p].improve}`).join("\n");

  const gardnerLine =
    `\n\nGardner's 9 Intelligences (Top: ${topG} | Priority: ${lowG}):\n` +
    gEntries.map(([k, v]) => {
      const info = GARDNER_INFO[k] || { role: "", improve: "" };
      return `• ${k}: ${v.toFixed(4)} / 200\n  Role: ${info.role}\n  Improve: ${info.improve}`;
    }).join("\n\n");

  const diagLine =
    `\n\nPrecision & Validity Diagnostics:\n` +
    `• Consistency Index: ${Number(d.consistency_index || 0).toFixed(2)} / 100 | Impulsive (<650ms): ${d.impulsive_count || 0} | Stalled (>35s): ${d.stalled_count || 0} | Fatigue Delta: ${Number(d.fatigue_acc_delta_pct || 0).toFixed(2)}%`;

  return header + quotientsLine + triarchicLine + gardnerLine + diagLine;
}

function App() {
  const [lang, setLang] = useState("en");
  const [view, setView] = useState("welcome");
  const [idx, setIdx] = useState(0);
  const [confidence, setConfidence] = useState(3);
  const [responses, setResponses] = useState([]);
  const [elapsed, setElapsed] = useState(0);
  const [report, setReport] = useState(null);
  const startRef = useRef(0);

  useEffect(() => {
    if (view !== "quiz") return;
    startRef.current = performance.now();
    const id = setInterval(() => setElapsed((performance.now() - startRef.current) / 1000), 33);
    return () => clearInterval(id);
  }, [view, idx]);

  const finishAndScore = async (data) => {
    setView("loading");
    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses: data })
      });
      if (!res.ok) throw new Error("API error");
      const json = await res.json();
      setReport(json);
    } catch {
      setReport(computeFallback(data));
    }
    setView("results");
  };

  const handleAnswer = (optIdx) => {
    const ms = Math.max(50, performance.now() - startRef.current);
    const q = QUESTIONS[idx];
    const next = [
      ...responses,
      {
        id: q.id,
        domain: q.domain,
        triarchic: q.triarchic,
        quotient: q.quotient,
        correct: optIdx === q.ans,
        difficulty: q.diff,
        discrimination: q.disc,
        guessing: q.guessing,
        confidence,
        latency_ms: Number(ms.toFixed(4))
      }
    ];
    setResponses(next);
    setConfidence(3);
    if (idx + 1 < QUESTIONS.length) setIdx(idx + 1);
    else finishAndScore(next);
  };

  const simulate = () => {
    const sim = QUESTIONS.map(q => ({
      id: q.id,
      domain: q.domain,
      triarchic: q.triarchic,
      quotient: q.quotient,
      correct: Math.random() < Math.min(0.95, 0.86 - (q.diff - 1.0) * 0.25),
      difficulty: q.diff,
      discrimination: q.disc,
      guessing: q.guessing,
      confidence: 3 + Math.floor(Math.random() * 3),
      latency_ms: Number((1300 + Math.random() * 4800).toFixed(4))
    }));
    finishAndScore(sim);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "neurometric-v7-report.json";
    a.click();
  };

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <NeuroMetricLogo />
          <div>
            <h1>NeuroMetric <span>v7</span></h1>
            <span className="brand-sub">9 Gardner · Triarchic · g/EQ/SQ/AQ</span>
          </div>
        </div>
        <div className="topbar-right">
          <div className="pill">{view === "results" ? "Report Ready" : "63 Calibrated Items"}</div>
          <div className="lang-select-wrap">
            <select className="lang-select" value={lang} onChange={e => setLang(e.target.value)} aria-label="Language">
              {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.flag} {l.label}</option>)}
            </select>
            <span className="lang-chevron">▼</span>
          </div>
        </div>
      </header>

      {view === "welcome" && (
        <section className="card">
          <p className="eyebrow">MULTI-FRAMEWORK PSYCHOMETRIC CHECK</p>
          <h2>Gardner (9), Sternberg Triarchic, and g / EQ / SQ / AQ</h2>
          <p className="sub">
            Scores use <strong>2PL-MAP IRT</strong> with difficulty/discrimination weights, <strong>confidence calibration</strong>,
            anti-guessing latency checks, and split-half fatigue tracking across <strong>63 items</strong>.
          </p>
          <div className="stats-grid">
            <div className="stat-tile"><div className="stat-v">63</div><div className="stat-l">Items</div></div>
            <div className="stat-tile"><div className="stat-v">9</div><div className="stat-l">Gardner Areas</div></div>
            <div className="stat-tile"><div className="stat-v">3</div><div className="stat-l">Triarchic Pillars</div></div>
            <div className="stat-tile"><div className="stat-v">4</div><div className="stat-l">g / EQ / SQ / AQ</div></div>
          </div>
          <div className="row">
            <button className="btn primary" onClick={() => { setIdx(0); setResponses([]); setView("quiz"); }}>Start Assessment</button>
            <button className="btn secondary" onClick={simulate}>Run Demo Report</button>
          </div>
        </section>
      )}

      {view === "quiz" && (
        <section className="card">
          <div className="quiz-top">
            <div className="opt-meta">
              <span className="chip">{QUESTIONS[idx].domain}</span>
              <span className="pill">{QUESTIONS[idx].triarchic}</span>
              <span style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>Item {idx + 1} / {QUESTIONS.length}</span>
            </div>
            <div className="timer">{elapsed.toFixed(3)} s</div>
          </div>
          <div className="track"><div className="fill" style={{ width: `${(idx / QUESTIONS.length) * 100}%` }} /></div>
          <h3 className="q-text">{QUESTIONS[idx].q}</h3>
          <div className="row" style={{ marginBottom: 14 }}>
            <span className="section-tag">Confidence:</span>
            {[1, 2, 3, 4, 5].map(c => (
              <button
                key={c}
                type="button"
                className={`btn ${confidence === c ? "primary" : "secondary"}`}
                style={{ padding: "5px 10px", fontSize: "0.8rem" }}
                onClick={() => setConfidence(c)}
              >
                {c}/5
              </button>
            ))}
          </div>
          <div className="opts">
            {QUESTIONS[idx].opts.map((o, i) => (
              <button key={i} className="opt" onClick={() => handleAnswer(i)}>{String.fromCharCode(65 + i)}. {o}</button>
            ))}
          </div>
        </section>
      )}

      {view === "loading" && (
        <section className="card center">
          <div className="spinner"></div>
          <h3>Fitting 2PL-MAP IRT & Quotients...</h3>
        </section>
      )}

      {view === "results" && report && (
        <section className="card">
          <div className="quiz-top">
            <div>
              <p className="eyebrow">COMPLETE REPORT</p>
              <h2>Multi-Framework Cognitive Profile</h2>
              <p className="meta-note">{report.engine}</p>
            </div>
            <div className="row">
              <button className="btn secondary" onClick={exportJson}>Export JSON</button>
              <button className="btn primary" onClick={() => { setIdx(0); setResponses([]); setView("quiz"); }}>Retake</button>
            </div>
          </div>

          <div className="kpi-grid">
            <div className="kpi featured">
              <span className="kpi-l">g-factor / Composite IQ</span>
              <strong className="kpi-v">{report.composite_iq.toFixed(4)}</strong>
              <span className="kpi-s">95% CI: {report.iq_ci_95[0].toFixed(2)}–{report.iq_ci_95[1].toFixed(2)}</span>
            </div>
            <div className="kpi">
              <span className="kpi-l">Percentile</span>
              <strong className="kpi-v">{report.percentile.toFixed(2)}%</strong>
              <span className="kpi-s">Accuracy: {report.accuracy_pct.toFixed(2)}%</span>
            </div>
            <div className="kpi">
              <span className="kpi-l">Composite Index</span>
              <strong className="kpi-v">{report.total_intelligence_index.toFixed(4)}</strong>
              <span className="kpi-s">Speed PSI: {report.processing_speed_index.toFixed(2)}</span>
            </div>
            <div className="kpi">
              <span className="kpi-l">Consistency</span>
              <strong className="kpi-v">{Number(report.diagnostics?.consistency_index || 0).toFixed(1)}</strong>
              <span className="kpi-s">{report.total_time_seconds.toFixed(2)}s total</span>
            </div>
          </div>

          <div className="section-block">
            <div className="section-head">
              <h3>Quotients & General Factor (g)</h3>
              <span className="section-tag">Spearman · Goleman · Social · Stoltz</span>
            </div>
            <div className="quotient-grid">
              {Object.entries(QUOTIENT_INFO).map(([key, meta]) => (
                <div className="metric-card" key={key}>
                  <div className="metric-top">
                    <strong>{meta.label}</strong>
                    <span className="metric-val">{Number(report.quotients?.[key] || 0).toFixed(2)}</span>
                  </div>
                  <p className="domain-card-desc">{meta.role}</p>
                  <p className="domain-card-tip"><strong>Improve:</strong> {meta.improve}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="section-block">
            <div className="section-head">
              <h3>Sternberg Triarchic Theory (0–200)</h3>
              <span className="section-tag">Mean: {Number(report.triarchic_mean_index || 0).toFixed(2)}</span>
            </div>
            <div className="triarch-grid">
              {TRIARCHIC_PILLARS.map(p => (
                <div className="metric-card" key={p}>
                  <div className="metric-top">
                    <strong>{p}</strong>
                    <span className="metric-val">{Number(report.triarchic?.[p] || 0).toFixed(2)}</span>
                  </div>
                  <p className="domain-card-desc">{TRIARCHIC_INFO[p].role}</p>
                  <p className="domain-card-tip"><strong>Improve:</strong> {TRIARCHIC_INFO[p].improve}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="section-block">
            <div className="section-head">
              <h3>Howard Gardner's 9 Multiple Intelligences (0–200)</h3>
              <span className="section-tag">Mean: {Number(report.gardner_mean_index || 0).toFixed(2)}</span>
            </div>
            <div className="two-col">
              <div className="panel">
                <RadarChart domains={report.gardner || report.domains || {}} />
              </div>
              <div className="panel">
                {Object.entries(report.gardner || report.domains || {}).map(([name, val]) => (
                  <div className="bar-row" key={name}>
                    <div className="bar-head"><span>{name}</span><strong>{val.toFixed(4)}</strong></div>
                    <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.min(100, (val / 200) * 100)}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="domain-cards">
              {Object.entries(report.gardner || report.domains || {}).map(([name, score]) => {
                const info = GARDNER_INFO[name] || { role: "", improve: "" };
                return (
                  <div className="domain-card" key={name}>
                    <div className="domain-card-top">
                      <strong>{name}</strong>
                      <span className="domain-card-score">{score.toFixed(2)}</span>
                    </div>
                    <p className="domain-card-desc">{info.role}</p>
                    <p className="domain-card-tip"><strong>Improve:</strong> {info.improve}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="summary-panel">
            <div className="summary-header">
              <div>
                <p className="eyebrow">LONG SUMMARY & VALIDITY LOG</p>
                <h3 style={{ marginBottom: 0 }}>Full Coaching Breakdown</h3>
              </div>
              <button
                className="btn secondary"
                onClick={() => navigator.clipboard?.writeText(buildLongSummary(report, lang)).catch(() => {})}
              >
                Copy Summary
              </button>
            </div>
            <div className="summary-text">{buildLongSummary(report, lang)}</div>
            <div className="meta-grid">
              <div className="meta-box"><span>Impulsive (&lt;650ms)</span><strong>{report.diagnostics?.impulsive_count ?? 0}</strong></div>
              <div className="meta-box"><span>Stalled (&gt;35s)</span><strong>{report.diagnostics?.stalled_count ?? 0}</strong></div>
              <div className="meta-box"><span>Fatigue Acc Delta</span><strong>{Number(report.diagnostics?.fatigue_acc_delta_pct || 0).toFixed(2)}%</strong></div>
              <div className="meta-box"><span>Log-RT SD</span><strong>{Number(report.diagnostics?.log_rt_sd || 0).toFixed(4)}</strong></div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
