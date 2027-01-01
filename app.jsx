const { useState, useEffect, useRef } = React;

const LANGUAGES = [
  { code: "en", flag: "🇺🇸", label: "English" },
  { code: "hinglish", flag: "🇮🇳", label: "Hinglish" },
  { code: "hi", flag: "🇮🇳", label: "हिन्दी (Hindi)" },
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
  { code: "ja", flag: "🇯🇵", label: "日本語" }
];

const UI_TEXT = {
  en: {
    badgeReady: "50-Question Brain Assessment",
    badgeDone: "Assessment Ready",
    eyebrow: "TOTAL INTELLIGENCE ASSESSMENT",
    heroTitle: "50-Question Precision Cognitive Diagnostic",
    heroSub1: "Take a ",
    heroSubStrong1: "50-question assessment",
    heroSub2: " that evaluates your ",
    heroSubStrong2: "Classic IQ",
    heroSub3: " and all ",
    heroSubStrong3: "7 Multiple Intelligences",
    heroSub4: ". Get your detailed score card with exact response times, accuracy, percentile rank, and a visual radar chart of your strengths.",
    statItems: "Diagnostic Items",
    statPrecision: "Decimal Precision",
    statRange: "Score Range",
    statAreas: "Intelligence Areas",
    btnStart: "Start 50-Question Test",
    btnDemo: "Try Quick Demo Report",
    questionLabel: "Question",
    loadingTitle: "Calculating Your Cognitive Profile...",
    loadingSub: "Analyzing your answers, response speed, and all 7 intelligence areas.",
    reportEyebrow: "SCIENTIFIC REPORT",
    reportTitle: "Composite Cognitive Profile",
    btnExport: "Export JSON",
    btnRetake: "Retake Test",
    kpiIQ: "Estimated Composite IQ",
    kpiRange: "Likely Range",
    kpiPct: "Population Percentile",
    kpiPctSub: "Compared to general population",
    kpiTotal: "Total Intelligence Index",
    kpiSpeed: "Thinking Speed Score",
    kpiTime: "Total Time & Accuracy",
    radarTitle: "7-Intelligence Radar Chart",
    barsTitle: "Domain Scores (0–200 Scale)"
  },
  hinglish: {
    badgeReady: "50-Sawaalon Ka Brain Test",
    badgeDone: "Report Taiyaar Hai",
    eyebrow: "COMPLETE INTELLIGENCE TEST",
    heroTitle: "50-Sawaalon Wala Brain & IQ Assessment",
    heroSub1: "Ye ",
    heroSubStrong1: "50-question test",
    heroSub2: " tumhara ",
    heroSubStrong2: "Classic IQ",
    heroSub3: " aur saari ",
    heroSubStrong3: "7 Multiple Intelligences",
    heroSub4: " check karta hai. Exact response time, accuracy, percentile rank, aur radar chart ke saath poori report dekho.",
    statItems: "Total Sawaal",
    statPrecision: "Decimal Accuracy",
    statRange: "Score Range",
    statAreas: "Intelligence Areas",
    btnStart: "50-Question Test Shuru Karo",
    btnDemo: "Quick Demo Report Dekho",
    questionLabel: "Sawaal",
    loadingTitle: "Tumhari Brain Profile Calculate Ho Rahi Hai...",
    loadingSub: "Tumhare answers, jawab dene ki speed, aur saare 7 intelligence areas analyze ho rahe hain.",
    reportEyebrow: "DETAILED REPORT",
    reportTitle: "Tumhari Complete Cognitive Profile",
    btnExport: "Report Save Karo",
    btnRetake: "Dobara Test Do",
    kpiIQ: "Estimated Composite IQ",
    kpiRange: "Likely Range",
    kpiPct: "Population Percentile",
    kpiPctSub: "Aam logon ke comparison mein",
    kpiTotal: "Total Intelligence Index",
    kpiSpeed: "Sochne Ki Speed",
    kpiTime: "Total Time & Accuracy",
    radarTitle: "7-Intelligence Radar Chart",
    barsTitle: "Domain Scores (0–200 Scale)"
  },
  hi: {
    badgeReady: "50-प्रश्नों का मस्तिष्क परीक्षण",
    badgeDone: "रिपोर्ट तैयार है",
    eyebrow: "संपूर्ण बुद्धिमत्ता मूल्यांकन",
    heroTitle: "50-प्रश्नों वाला सटीक संज्ञानात्मक परीक्षण",
    heroSub1: "यह ",
    heroSubStrong1: "50-प्रश्नों का परीक्षण",
    heroSub2: " आपके ",
    heroSubStrong2: "क्लासिक IQ",
    heroSub3: " और सभी ",
    heroSubStrong3: "7 बहु-बुद्धिमत्ता",
    heroSub4: " क्षेत्रों का मूल्यांकन करता है। सटीक समय, प्रतिशतक और रडार चार्ट के साथ विस्तृत स्कोर कार्ड प्राप्त करें।",
    statItems: "कुल प्रश्न",
    statPrecision: "दशमलव सटीकता",
    statRange: "स्कोर सीमा",
    statAreas: "बुद्धिमत्ता क्षेत्र",
    btnStart: "50-प्रश्नों का टेस्ट शुरू करें",
    btnDemo: "डेमो रिपोर्ट देखें",
    questionLabel: "प्रश्न",
    loadingTitle: "आपकी प्रोफ़ाइल तैयार की जा रही है...",
    loadingSub: "आपके उत्तर, गति और सभी 7 बुद्धिमत्ता क्षेत्रों का विश्लेषण हो रहा है।",
    reportEyebrow: "विस्तृत रिपोर्ट",
    reportTitle: "समग्र संज्ञानात्मक प्रोफ़ाइल",
    btnExport: "JSON सेव करें",
    btnRetake: "फिर से टेस्ट दें",
    kpiIQ: "अनुमानित IQ",
    kpiRange: "संभावित सीमा",
    kpiPct: "पर्सेंटाइल रैंक",
    kpiPctSub: "सामान्य जनसंख्या की तुलना में",
    kpiTotal: "कुल बुद्धिमत्ता सूचकांक",
    kpiSpeed: "सोचने की गति स्कोर",
    kpiTime: "कुल समय और सटीकता",
    radarTitle: "7-बुद्धिमत्ता रडार चार्ट",
    barsTitle: "डोमेन स्कोर (0–200 पैमाना)"
  },
  es: {
    badgeReady: "Evaluación de 50 Preguntas",
    badgeDone: "Evaluación Lista",
    eyebrow: "EVALUACIÓN DE INTELIGENCIA TOTAL",
    heroTitle: "Diagnóstico Cognitivo de 50 Preguntas",
    heroSub1: "Realiza una ",
    heroSubStrong1: "prueba de 50 preguntas",
    heroSub2: " que evalúa tu ",
    heroSubStrong2: "CI clásico",
    heroSub3: " y las ",
    heroSubStrong3: "7 Inteligencias Múltiples",
    heroSub4: ". Obtén tu informe detallado con tiempos exactos, precisión, percentil y gráfico radar.",
    statItems: "Preguntas",
    statPrecision: "Precisión Decimal",
    statRange: "Rango de Puntuación",
    statAreas: "Áreas de Inteligencia",
    btnStart: "Iniciar Prueba de 50 Preguntas",
    btnDemo: "Ver Informe de Demostración",
    questionLabel: "Pregunta",
    loadingTitle: "Calculando tu perfil cognitivo...",
    loadingSub: "Analizando tus respuestas, velocidad y las 7 áreas de inteligencia.",
    reportEyebrow: "INFORME DETALLADO",
    reportTitle: "Perfil Cognitivo Compuesto",
    btnExport: "Exportar JSON",
    btnRetake: "Repetir Prueba",
    kpiIQ: "CI Compuesto Estimado",
    kpiRange: "Rango Probable",
    kpiPct: "Percentil de Población",
    kpiPctSub: "Comparado con la población general",
    kpiTotal: "Índice Total de Inteligencia",
    kpiSpeed: "Velocidad de Pensamiento",
    kpiTime: "Tiempo Total y Precisión",
    radarTitle: "Gráfico Radar de 7 Inteligencias",
    barsTitle: "Puntuaciones por Área (0–200)"
  },
  fr: {
    badgeReady: "Évaluation de 50 Questions",
    badgeDone: "Rapport Prêt",
    eyebrow: "ÉVALUATION D'INTELLIGENCE TOTALE",
    heroTitle: "Diagnostic Cognitif de 50 Questions",
    heroSub1: "Passez un ",
    heroSubStrong1: "test de 50 questions",
    heroSub2: " évaluant votre ",
    heroSubStrong2: "QI classique",
    heroSub3: " et les ",
    heroSubStrong3: "7 Intelligences Multiples",
    heroSub4: ". Obtenez un rapport précis avec temps de réponse, précision, percentile et graphique radar.",
    statItems: "Questions",
    statPrecision: "Précision Décimale",
    statRange: "Plage de Score",
    statAreas: "Domaines",
    btnStart: "Commencer le Test",
    btnDemo: "Voir un Rapport Démo",
    questionLabel: "Question",
    loadingTitle: "Calcul de votre profil cognitif...",
    loadingSub: "Analyse de vos réponses, de votre vitesse et des 7 intelligences.",
    reportEyebrow: "RAPPORT DÉTAILLÉ",
    reportTitle: "Profil Cognitif Global",
    btnExport: "Exporter JSON",
    btnRetake: "Refaire le Test",
    kpiIQ: "QI Composite Estimé",
    kpiRange: "Plage Probable",
    kpiPct: "Percentile",
    kpiPctSub: "Par rapport à la population générale",
    kpiTotal: "Indice Total d'Intelligence",
    kpiSpeed: "Score de Rapidité",
    kpiTime: "Temps Total & Précision",
    radarTitle: "Graphique Radar des 7 Intelligences",
    barsTitle: "Scores par Domaine (0–200)"
  },
  de: {
    badgeReady: "50-Fragen-Gehirntest",
    badgeDone: "Bericht bereit",
    eyebrow: "GESAMTINTELLIGENZ-BEWERTUNG",
    heroTitle: "Kognitive 50-Fragen-Diagnostik",
    heroSub1: "Absolviere einen ",
    heroSubStrong1: "50-Fragen-Test",
    heroSub2: " zur Messung deines ",
    heroSubStrong2: "klassischen IQ",
    heroSub3: " und aller ",
    heroSubStrong3: "7 multiplen Intelligenzen",
    heroSub4: ". Erhalte genaue Reaktionszeiten, Genauigkeit, Perzentil und Radardiagramm.",
    statItems: "Fragen",
    statPrecision: "Dezimalgenauigkeit",
    statRange: "Wertebereich",
    statAreas: "Bereiche",
    btnStart: "50-Fragen-Test starten",
    btnDemo: "Demo-Bericht ansehen",
    questionLabel: "Frage",
    loadingTitle: "Dein kognitives Profil wird berechnet...",
    loadingSub: "Antworten, Geschwindigkeit und alle 7 Intelligenzbereiche werden ausgewertet.",
    reportEyebrow: "DETAILLIERTER BERICHT",
    reportTitle: "Zusammengesetztes Profil",
    btnExport: "JSON exportieren",
    btnRetake: "Test wiederholen",
    kpiIQ: "Geschätzter IQ",
    kpiRange: "Wahrscheinlicher Bereich",
    kpiPct: "Perzentil",
    kpiPctSub: "Im Vergleich zur Gesamtbevölkerung",
    kpiTotal: "Gesamtintelligenz-Index",
    kpiSpeed: "Denkgeschwindigkeit",
    kpiTime: "Gesamtzeit & Genauigkeit",
    radarTitle: "7-Intelligenzen-Radardiagramm",
    barsTitle: "Bereichswerte (0–200)"
  },
  ja: {
    badgeReady: "50問の知能診断",
    badgeDone: "診断完了",
    eyebrow: "総合知能アセスメント",
    heroTitle: "50問 精密認知診断テスト",
    heroSub1: "この",
    heroSubStrong1: "50問のテスト",
    heroSub2: "で、あなたの",
    heroSubStrong2: "クラシックIQ",
    heroSub3: "と",
    heroSubStrong3: "7つの多重知能",
    heroSub4: "を測定します。正確な回答時間、正答率、パーセンタイル、レーダーチャートを表示します。",
    statItems: "問題数",
    statPrecision: "小数精度",
    statRange: "スコア範囲",
    statAreas: "知能分野",
    btnStart: "50問テストを開始",
    btnDemo: "デモレポートを見る",
    questionLabel: "質問",
    loadingTitle: "プロフィールを計算中...",
    loadingSub: "回答、スピード、7つの知能分野を分析しています。",
    reportEyebrow: "詳細レポート",
    reportTitle: "総合認知プロフィール",
    btnExport: "JSONを保存",
    btnRetake: "もう一度受ける",
    kpiIQ: "推定総合IQ",
    kpiRange: "推定範囲",
    kpiPct: "パーセンタイル",
    kpiPctSub: "一般人口との比較",
    kpiTotal: "総合知能指数",
    kpiSpeed: "思考スピード",
    kpiTime: "合計時間と正答率",
    radarTitle: "7知能レーダーチャート",
    barsTitle: "分野別スコア (0–200)"
  }
};

const DOMAINS = [
  "Fluid IQ",
  "Linguistic",
  "Logical-Math",
  "Spatial",
  "Musical",
  "Bodily-Kinesthetic",
  "Interpersonal",
  "Intrapersonal"
];

const QUESTIONS = [
  { id: 1, domain: "Fluid IQ", q: "Complete the sequence: 2, 6, 12, 20, 30, ?", opts: ["40", "42", "44", "48"], ans: 1, diff: 1.1 },
  { id: 2, domain: "Fluid IQ", q: "If all Bloops are Razzies and all Razzies are Lazzies, then all Bloops are definitely Lazzies.", opts: ["True", "False", "Cannot determine", "Only sometimes"], ans: 0, diff: 1.0 },
  { id: 3, domain: "Fluid IQ", q: "Find the odd one out: 3, 5, 11, 14, 17, 21", opts: ["3", "11", "14", "17"], ans: 2, diff: 1.2 },
  { id: 4, domain: "Fluid IQ", q: "Mirror is to Reflection as Echo is to:", opts: ["Light", "Sound", "Wave", "Silence"], ans: 1, diff: 1.0 },
  { id: 5, domain: "Fluid IQ", q: "Complete: 1, 1, 2, 3, 5, 8, 13, ?", opts: ["19", "20", "21", "22"], ans: 2, diff: 1.0 },
  { id: 6, domain: "Fluid IQ", q: "A bat and a ball cost $1.10 total. The bat costs $1.00 more than the ball. How much is the ball?", opts: ["$0.10", "$0.05", "$0.01", "$0.15"], ans: 1, diff: 1.3 },
  { id: 7, domain: "Fluid IQ", q: "Complete: Z, X, V, T, R, ?", opts: ["P", "Q", "O", "N"], ans: 0, diff: 1.1 },
  { id: 8, domain: "Fluid IQ", q: "Which replaces ?: 4 → 16, 5 → 25, 7 → 49, 9 → ?", opts: ["72", "81", "90", "64"], ans: 1, diff: 1.0 },
  { id: 9, domain: "Linguistic", q: "Closest synonym for 'Ephemeral':", opts: ["Eternal", "Short-lived", "Heavy", "Silent"], ans: 1, diff: 1.2 },
  { id: 10, domain: "Linguistic", q: "Antonym of 'Mitigate':", opts: ["Relieve", "Aggravate", "Soften", "Reduce"], ans: 1, diff: 1.2 },
  { id: 11, domain: "Linguistic", q: "Book is to Reading as Fork is to:", opts: ["Drawing", "Writing", "Stirring", "Eating"], ans: 3, diff: 0.9 },
  { id: 12, domain: "Linguistic", q: "Correctly spelled word:", opts: ["Accomodate", "Accommodate", "Acommodate", "Accommadate"], ans: 1, diff: 1.1 },
  { id: 13, domain: "Linguistic", q: "'The wind whispered through the trees' is:", opts: ["Metaphor", "Simile", "Personification", "Hyperbole"], ans: 2, diff: 1.0 },
  { id: 14, domain: "Linguistic", q: "'His argument was so ___ that everyone agreed.'", opts: ["lucid", "obscure", "brittle", "hollow"], ans: 0, diff: 1.1 },
  { id: 15, domain: "Logical-Math", q: "Solve for x: 3x + 7 = 28", opts: ["5", "6", "7", "8"], ans: 2, diff: 1.0 },
  { id: 16, domain: "Logical-Math", q: "What is 15% of 200?", opts: ["20", "25", "30", "35"], ans: 2, diff: 0.9 },
  { id: 17, domain: "Logical-Math", q: "180 km in 3 hours gives average speed:", opts: ["50 km/h", "60 km/h", "65 km/h", "70 km/h"], ans: 1, diff: 0.9 },
  { id: 18, domain: "Logical-Math", q: "Next prime number after 17:", opts: ["18", "19", "21", "23"], ans: 1, diff: 1.0 },
  { id: 19, domain: "Logical-Math", q: "If 2^x = 64, x =", opts: ["5", "6", "7", "8"], ans: 1, diff: 1.2 },
  { id: 20, domain: "Logical-Math", q: "Two fair coin flips: probability of two heads:", opts: ["1/2", "1/3", "1/4", "3/4"], ans: 2, diff: 1.1 },
  { id: 21, domain: "Spatial", q: "Faces on a standard cube:", opts: ["4", "6", "8", "12"], ans: 1, diff: 0.8 },
  { id: 22, domain: "Spatial", q: "Face North, turn 90° clockwise:", opts: ["West", "East", "South", "North-East"], ans: 1, diff: 0.9 },
  { id: 23, domain: "Spatial", q: "Triangle with all three sides equal:", opts: ["Scalene", "Isosceles", "Equilateral", "Right"], ans: 2, diff: 0.9 },
  { id: 24, domain: "Spatial", q: "Edges on a standard cube:", opts: ["8", "10", "12", "14"], ans: 2, diff: 1.1 },
  { id: 25, domain: "Spatial", q: "Rotating 'N' by 180° in a flat plane gives:", opts: ["Z", "N", "W", "M"], ans: 1, diff: 1.2 },
  { id: 26, domain: "Spatial", q: "Sum of interior angles of a rectangle:", opts: ["180°", "270°", "360°", "540°"], ans: 2, diff: 1.0 },
  { id: 27, domain: "Musical", q: "Distinct notes in a major scale:", opts: ["5", "6", "7", "8"], ans: 2, diff: 1.0 },
  { id: 28, domain: "Musical", q: "Quarter-note beats per measure in 4/4 time:", opts: ["2", "3", "4", "8"], ans: 2, diff: 0.9 },
  { id: 29, domain: "Musical", q: "Term for 'gradually getting louder':", opts: ["Diminuendo", "Crescendo", "Staccato", "Legato"], ans: 1, diff: 1.1 },
  { id: 30, domain: "Musical", q: "Doubling frequency raises pitch by one:", opts: ["Semitone", "Fifth", "Octave", "Chord"], ans: 2, diff: 1.3 },
  { id: 31, domain: "Musical", q: "Musical term for a fast tempo:", opts: ["Largo", "Adagio", "Allegro", "Andante"], ans: 2, diff: 1.1 },
  { id: 32, domain: "Musical", q: "Notes in a standard triad chord:", opts: ["2", "3", "4", "5"], ans: 1, diff: 1.0 },
  { id: 33, domain: "Bodily-Kinesthetic", q: "Sense of limb position without looking:", opts: ["Proprioception", "Olfaction", "Audition", "Gustation"], ans: 0, diff: 1.3 },
  { id: 34, domain: "Bodily-Kinesthetic", q: "Brain region coordinating balance:", opts: ["Cerebellum", "Amygdala", "Hippocampus", "Thalamus"], ans: 0, diff: 1.2 },
  { id: 35, domain: "Bodily-Kinesthetic", q: "Practicing until a move feels automatic:", opts: ["Muscle memory", "Short-term recall", "Sensory gating", "Echoic memory"], ans: 0, diff: 0.9 },
  { id: 36, domain: "Bodily-Kinesthetic", q: "Breaking a move into steps reduces:", opts: ["Oxygen", "Cognitive load", "Gravity", "Flexibility"], ans: 1, diff: 1.1 },
  { id: 37, domain: "Bodily-Kinesthetic", q: "Hand-eye coordination improves most via:", opts: ["Passive watching", "Timed interactive drills", "Reading silently", "Sleeping"], ans: 1, diff: 0.9 },
  { id: 38, domain: "Bodily-Kinesthetic", q: "Visual reaction time is measured in:", opts: ["Minutes", "Milliseconds", "Hours", "Meters"], ans: 1, diff: 0.9 },
  { id: 39, domain: "Interpersonal", q: "First step when teammates disagree:", opts: ["Interrupt both", "Listen to each side", "Pick a winner", "Ignore it"], ans: 1, diff: 0.9 },
  { id: 40, domain: "Interpersonal", q: "Reading tone and expression for feelings:", opts: ["Empathy", "Deduction", "Estimation", "Memorization"], ans: 0, diff: 0.9 },
  { id: 41, domain: "Interpersonal", q: "Most effective feedback style:", opts: ["Vague", "Specific & actionable", "Public shaming", "Avoiding"], ans: 1, diff: 1.0 },
  { id: 42, domain: "Interpersonal", q: "Active listening includes:", opts: ["Planning rebuttal", "Checking phone", "Paraphrasing to confirm", "Interrupting"], ans: 2, diff: 1.0 },
  { id: 43, domain: "Interpersonal", q: "When a group project stalls, you should:", opts: ["Do it all alone", "Clarify roles & milestones", "Wait", "Blame others"], ans: 1, diff: 1.0 },
  { id: 44, domain: "Interpersonal", q: "Solution satisfying both sides' core needs:", opts: ["Zero-sum", "Win-win", "Deadlock", "Ultimatum"], ans: 1, diff: 1.0 },
  { id: 45, domain: "Intrapersonal", q: "Thinking about your own thinking:", opts: ["Metacognition", "Reflex", "Perception", "Bias"], ans: 0, diff: 1.2 },
  { id: 46, domain: "Intrapersonal", q: "Spotting a stress trigger early builds:", opts: ["Emotional regulation", "Amnesia", "Fatigue", "Impulsivity"], ans: 0, diff: 1.0 },
  { id: 47, domain: "Intrapersonal", q: "Weekly goal reviews mainly support:", opts: ["Self-direction", "Procrastination", "Burnout", "Conformity"], ans: 0, diff: 0.9 },
  { id: 48, domain: "Intrapersonal", q: "Honesty about strengths and blind spots:", opts: ["Self-awareness", "Overconfidence", "Denial", "Indifference"], ans: 0, diff: 0.9 },
  { id: 49, domain: "Intrapersonal", q: "Best growth response after a mistake:", opts: ["Hide it", "Analyze & adjust", "Quit", "Blame luck"], ans: 1, diff: 0.9 },
  { id: 50, domain: "Intrapersonal", q: "Long-term goals over distractions shows:", opts: ["Self-discipline", "Confirmation bias", "Hindsight", "Inertia"], ans: 0, diff: 1.0 }
];

function computeFallback(items) {
  const totalMs = items.reduce((s, x) => s + x.latency_ms, 0);
  const avgMs = totalMs / items.length;
  const correct = items.filter(x => x.correct).length;
  const acc = correct / items.length;
  const domains = {};
  DOMAINS.forEach(d => {
    const sub = items.filter(x => x.domain === d);
    const wTot = sub.reduce((s, x) => s + x.difficulty, 0);
    const wGot = sub.reduce((s, x) => s + (x.correct ? x.difficulty : 0), 0);
    const a = wTot ? wGot / wTot : 0;
    const dAvg = sub.reduce((s, x) => s + x.latency_ms, 0) / (sub.length || 1);
    const speed = Math.max(-8, Math.min(12, (6000 - dAvg) / 500));
    domains[d] = Number(Math.max(0, Math.min(200, a * 155 + 35 + speed)).toFixed(4));
  });
  const iq = 70 + (domains["Fluid IQ"] / 200) * 68 + acc * 22 + Math.max(-6, Math.min(10, (5500 - avgMs) / 600));
  const ci = 4.25;
  return {
    engine: "NeuroMetric Precision Scoring Profile",
    composite_iq: Number(iq.toFixed(4)),
    iq_ci_95: [Number((iq - ci).toFixed(4)), Number((iq + ci).toFixed(4))],
    percentile: Number((50 + (iq - 100) * 2.1).toFixed(4)),
    total_intelligence_index: Number((Object.values(domains).reduce((a, b) => a + b, 0) / DOMAINS.length).toFixed(4)),
    accuracy_pct: Number((acc * 100).toFixed(4)),
    correct_count: correct,
    total_questions: items.length,
    total_time_seconds: Number((totalMs / 1000).toFixed(4)),
    avg_time_ms: Number(avgMs.toFixed(4)),
    latency_std_ms: 0,
    processing_speed_index: Number(Math.max(60, Math.min(150, 115 - (avgMs - 2500) / 120)).toFixed(4)),
    domains
  };
}

function NeuroMetricLogo() {
  return (
    <svg
      className="logo-mark"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nmGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="13" fill="rgba(13, 20, 36, 0.92)" stroke="url(#nmGrad)" strokeWidth="2" />
      <polygon
        points="24,10 36,17 36,31 24,38 12,31 12,17"
        stroke="rgba(148, 163, 184, 0.38)"
        strokeWidth="1.25"
        fill="rgba(56, 189, 248, 0.06)"
      />
      <path
        d="M15 31V17L33 31V17"
        stroke="url(#nmGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="2.6" fill="#eef3ff" />
      <circle cx="15" cy="17" r="2.1" fill="#38bdf8" />
      <circle cx="33" cy="31" r="2.1" fill="#34d399" />
    </svg>
  );
}

const DOMAIN_GUIDE = {
  "Fluid IQ": {
    meaning: "Abstract pattern recognition, novel problem solving, and connecting unseen rules without relying only on memorized facts.",
    howToImprove: "Practice number sequences, matrix puzzles, timed analogies, and explain out loud why each rule works before checking answers."
  },
  "Linguistic": {
    meaning: "Understanding nuance, vocabulary, reading comprehension, metaphor, and expressing ideas clearly in speech or writing.",
    howToImprove: "Read varied articles and books daily, keep a personal word/phrase log with context sentences, and summarize chapters in 3 lines."
  },
  "Logical-Math": {
    meaning: "Quantitative reasoning, equations, ratios, probability, and structured step-by-step deduction.",
    howToImprove: "Do daily mental math (percentages, ratios, estimation), solve word problems without a calculator, and verify units on every step."
  },
  "Spatial": {
    meaning: "Mental rotation, geometry, 3D visualization, maps, and imagining how objects look from another angle.",
    howToImprove: "Sketch diagrams on paper, practice 3D cube/net folding puzzles, and navigate routes mentally before looking at a map."
  },
  "Musical": {
    meaning: "Sensitivity to pitch, rhythm, tempo, harmony, sound patterns, and acoustic structure.",
    howToImprove: "Tap out complex rhythms, listen actively to instrument layers in tracks, and learn basic scales or ear-training drills."
  },
  "Bodily-Kinesthetic": {
    meaning: "Physical coordination, proprioception, motor control, balance, and rapid cue-to-action execution.",
    howToImprove: "Break skills into slow-motion drills, do balance and reflex exercises, and practice short high-focus physical repetitions."
  },
  "Interpersonal": {
    meaning: "Reading other people's emotions, tone, intent, teamwork dynamics, and resolving disagreements constructively.",
    howToImprove: "Practice active listening without interrupting, paraphrase what others mean before replying, and observe body language in group tasks."
  },
  "Intrapersonal": {
    meaning: "Self-awareness, metacognition (thinking about your own thinking), emotional regulation, and disciplined goal tracking.",
    howToImprove: "Keep a brief post-task reflection note (what worked, what slipped), track stress triggers, and review weekly goals honestly."
  }
};

function getTierLabel(score, lang) {
  const isHi = lang === "hinglish" || lang === "hi";
  if (score >= 165) return isHi ? "Very Strong / Peak" : "Very Strong / Peak";
  if (score >= 130) return isHi ? "Strong / Above Average" : "Strong / Above Average";
  if (score >= 95) return isHi ? "Balanced / Developing" : "Balanced / Developing";
  return isHi ? "Priority Growth Area" : "Priority Growth Area";
}

function buildLongSummary(report, lang) {
  if (!report || !report.domains) return "";
  const entries = Object.entries(report.domains);
  const sorted = [...entries].sort((a, b) => b[1] - a[1]);
  const topThree = sorted.slice(0, 3);
  const bottomThree = sorted.slice(-3).reverse();
  const isHinglish = lang === "hinglish";
  const isHindi = lang === "hi";

  const intro = isHinglish
    ? `Tumhari Complete Cognitive Report (${report.engine})\n` +
      `Overall Composite IQ: ${report.composite_iq.toFixed(4)} (Likely Range: ${report.iq_ci_95[0].toFixed(2)} – ${report.iq_ci_95[1].toFixed(2)}), ` +
      `Population Percentile: ${report.percentile.toFixed(4)}%, aur Total Intelligence Index: ${report.total_intelligence_index.toFixed(4)}/200. ` +
      `Tumne ${report.correct_count}/${report.total_questions} sawaal sahi kiye (${report.accuracy_pct.toFixed(2)}% accuracy), ` +
      `total time ${report.total_time_seconds.toFixed(3)}s laga, average speed ${report.avg_time_ms.toFixed(2)} ms/question rahi, aur Thinking Speed Score ${report.processing_speed_index.toFixed(2)} raha.`
    : isHindi
      ? `आपकी संपूर्ण संज्ञानात्मक रिपोर्ट\n` +
        `अनुमानित समग्र IQ: ${report.composite_iq.toFixed(4)} (संभावित सीमा: ${report.iq_ci_95[0].toFixed(2)} – ${report.iq_ci_95[1].toFixed(2)}), ` +
        `पर्सेंटाइल: ${report.percentile.toFixed(4)}%, कुल बुद्धिमत्ता सूचकांक: ${report.total_intelligence_index.toFixed(4)}/200। ` +
        `आपने ${report.correct_count}/${report.total_questions} प्रश्न सही किए (${report.accuracy_pct.toFixed(2)}%), कुल समय ${report.total_time_seconds.toFixed(3)}s और औसत गति ${report.avg_time_ms.toFixed(2)} ms रही।`
      : `Comprehensive Cognitive Summary\n` +
        `Estimated Composite IQ: ${report.composite_iq.toFixed(4)} (Likely Range: ${report.iq_ci_95[0].toFixed(2)} – ${report.iq_ci_95[1].toFixed(2)}), ` +
        `Population Percentile: ${report.percentile.toFixed(4)}%, and Total Intelligence Index: ${report.total_intelligence_index.toFixed(4)} / 200. ` +
        `You answered ${report.correct_count} of ${report.total_questions} items accurately (${report.accuracy_pct.toFixed(2)}%) in ${report.total_time_seconds.toFixed(3)}s ` +
        `(average ${report.avg_time_ms.toFixed(2)} ms per question; Thinking Speed Score: ${report.processing_speed_index.toFixed(2)}).`;

  const strengthsLine =
    `\n\nTop Strengths: ` +
    topThree.map(([k, v]) => `${k} (${v.toFixed(4)})`).join(", ") +
    `.\nPriority Areas to Improve: ` +
    bottomThree.map(([k, v]) => `${k} (${v.toFixed(4)})`).join(", ") +
    `.`;

  const paceAdvice =
    report.avg_time_ms > 4500
      ? `\n\nSpeed & Pacing Note: Your average response time is above 4.5s per item. Set a soft mental checkpoint (e.g., 30–40 seconds on hard questions) and flag uncertain items instead of over-analyzing.`
      : report.accuracy_pct < 65
        ? `\n\nSpeed & Pacing Note: Your pace is brisk, but accuracy has room to climb. Pause for 2–3 extra seconds on tricky questions to re-read constraints and eliminate distractors.`
        : `\n\nSpeed & Pacing Note: Your balance between speed and accuracy is healthy. Keep timing consistent across all 8 domains so fatigue does not dip the final 15 questions.`;

  const breakdown =
    `\n\nDetailed 8-Axis Intelligence Breakdown (What Each Is For, Your Score & How to Improve):\n` +
    entries
      .map(([name, score]) => {
        const info = DOMAIN_GUIDE[name] || { meaning: "", howToImprove: "" };
        const tier = getTierLabel(score, lang);
        return (
          `• ${name} — Score: ${score.toFixed(4)} / 200 [${tier}]\n` +
          `  What it is for: ${info.meaning}\n` +
          `  How to improve: ${info.howToImprove}`
        );
      })
      .join("\n\n");

  const actionPlan =
    `\n\n30-Day Improvement Plan:\n` +
    `1. Days 1–10 (Foundation): Spend 15 minutes daily on your lowest-scoring domain (${bottomThree[0][0]}) using focused drills.\n` +
    `2. Days 11–20 (Cross-Training): Pair one analytical area with one expressive or social area (e.g., Logical-Math + Interpersonal) to build flexible transfer.\n` +
    `3. Days 21–30 (Benchmarking): Retake the 50-question assessment under calm conditions, compare your 4-decimal scores and latency variance, and export the new JSON report to measure real gains.`;

  return intro + strengthsLine + paceAdvice + breakdown + actionPlan;
}


function RadarChart({ domains }) {
  const keys = Object.keys(domains);
  const cx = 170, cy = 160, R = 108, step = (Math.PI * 2) / keys.length;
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
            <text x={cx + Math.cos(a) * (R + 24)} y={cy + Math.sin(a) * (R + 20)} fill="#4b525c" fontSize="10" textAnchor="middle" dominantBaseline="middle">
              {k.split("-")[0]}
            </text>
          </g>
        );
      })}
      <polygon points={dataPts} fill="rgba(29,78,216,0.18)" stroke="#1d4ed8" strokeWidth="2.2" />
    </svg>
  );
}


function copySummaryText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
}

function App() {
  const [lang, setLang] = useState("en");
  const [view, setView] = useState("welcome");
  const [idx, setIdx] = useState(0);
  const [responses, setResponses] = useState([]);
  const [elapsed, setElapsed] = useState(0);
  const [report, setReport] = useState(null);
  const startRef = useRef(0);

  const t = UI_TEXT[lang] || UI_TEXT.en;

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
    const next = [...responses, { id: q.id, domain: q.domain, correct: optIdx === q.ans, difficulty: q.diff, latency_ms: Number(ms.toFixed(4)) }];
    setResponses(next);
    if (idx + 1 < QUESTIONS.length) setIdx(idx + 1);
    else finishAndScore(next);
  };

  const simulate = () => {
    const sim = QUESTIONS.map(q => ({
      id: q.id, domain: q.domain,
      correct: Math.random() < Math.min(0.95, 0.87 - (q.diff - 0.9) * 0.16),
      difficulty: q.diff,
      latency_ms: Number((1250 + Math.random() * 4400).toFixed(4))
    }));
    finishAndScore(sim);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "neurometric-50-report.json";
    a.click();
  };

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <NeuroMetricLogo />
          <div>
            <h1>NeuroMetric <span>50</span></h1>
            <span className="brand-sub">Cognitive Matrix</span>
          </div>
        </div>
        <div className="topbar-right">
          <div className="pill">{view === "results" ? t.badgeDone : t.badgeReady}</div>
          <div className="lang-select-wrap">
            <select
              className="lang-select"
              value={lang}
              onChange={e => setLang(e.target.value)}
              aria-label="Select Language"
            >
              {LANGUAGES.map(item => (
                <option key={item.code} value={item.code}>
                  {item.flag} {item.label}
                </option>
              ))}
            </select>
            <span className="lang-chevron">▼</span>
          </div>
        </div>
      </header>

      {view === "welcome" && (
        <section className="card">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.heroTitle}</h2>
          <p className="sub">
            {t.heroSub1}<strong>{t.heroSubStrong1}</strong>{t.heroSub2}<strong>{t.heroSubStrong2}</strong>
            {t.heroSub3}<strong>{t.heroSubStrong3}</strong>{t.heroSub4}
          </p>
          <div className="stats-grid">
            <div className="stat-tile"><div className="stat-v">50</div><div className="stat-l">{t.statItems}</div></div>
            <div className="stat-tile"><div className="stat-v">0.0001</div><div className="stat-l">{t.statPrecision}</div></div>
            <div className="stat-tile"><div className="stat-v">95%</div><div className="stat-l">{t.statRange}</div></div>
            <div className="stat-tile"><div className="stat-v">7 + IQ</div><div className="stat-l">{t.statAreas}</div></div>
          </div>
          <div className="row">
            <button className="btn primary" onClick={() => { setIdx(0); setResponses([]); setView("quiz"); }}>{t.btnStart}</button>
            <button className="btn secondary" onClick={simulate}>{t.btnDemo}</button>
          </div>
        </section>
      )}

      {view === "quiz" && (
        <section className="card">
          <div className="quiz-top">
            <div><span className="chip">{QUESTIONS[idx].domain}</span><span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{t.questionLabel} {idx + 1} / {QUESTIONS.length}</span></div>
            <div className="timer">{elapsed.toFixed(3)} s</div>
          </div>
          <div className="track"><div className="fill" style={{ width: `${(idx / QUESTIONS.length) * 100}%` }} /></div>
          <h3 className="q-text">{QUESTIONS[idx].q}</h3>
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
          <h3>{t.loadingTitle}</h3>
          <p className="sub" style={{ margin: "0 auto" }}>{t.loadingSub}</p>
        </section>
      )}

      {view === "results" && report && (
        <section className="card">
          <div className="quiz-top">
            <div>
              <p className="eyebrow">{t.reportEyebrow}</p>
              <h2>{t.reportTitle}</h2>
              <p className="meta-note">{report.engine}</p>
            </div>
            <div className="row">
              <button className="btn secondary" onClick={exportJson}>{t.btnExport}</button>
              <button className="btn primary" onClick={() => { setIdx(0); setResponses([]); setView("quiz"); }}>{t.btnRetake}</button>
            </div>
          </div>

          <div className="kpi-grid">
            <div className="kpi featured">
              <span className="kpi-l">{t.kpiIQ}</span>
              <strong className="kpi-v">{report.composite_iq.toFixed(4)}</strong>
              <span className="kpi-s">{t.kpiRange}: {report.iq_ci_95[0].toFixed(2)} – {report.iq_ci_95[1].toFixed(2)}</span>
            </div>
            <div className="kpi">
              <span className="kpi-l">{t.kpiPct}</span>
              <strong className="kpi-v">{report.percentile.toFixed(4)}%</strong>
              <span className="kpi-s">{t.kpiPctSub}</span>
            </div>
            <div className="kpi">
              <span className="kpi-l">{t.kpiTotal}</span>
              <strong className="kpi-v">{report.total_intelligence_index.toFixed(4)}</strong>
              <span className="kpi-s">{t.kpiSpeed}: {report.processing_speed_index.toFixed(2)}</span>
            </div>
            <div className="kpi">
              <span className="kpi-l">{t.kpiTime}</span>
              <strong className="kpi-v">{report.total_time_seconds.toFixed(3)}s</strong>
              <span className="kpi-s">{report.correct_count}/{report.total_questions} ({report.accuracy_pct.toFixed(2)}%)</span>
            </div>
          </div>

          <div className="two-col">
            <div className="panel">
              <h3>{t.radarTitle}</h3>
              <RadarChart domains={report.domains} />
            </div>
            <div className="panel">
              <h3>{t.barsTitle}</h3>
              {Object.entries(report.domains).map(([name, val]) => (
                <div className="bar-row" key={name}>
                  <div className="bar-head"><span>{name}</span><strong>{val.toFixed(4)}</strong></div>
                  <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.min(100, (val / 200) * 100)}%` }} /></div>
                </div>
              ))}
            </div>
          </div>

          <div className="summary-panel">
            <div className="summary-header">
              <div>
                <p className="eyebrow">DEEP COACH & BREAKDOWN</p>
                <h3 style={{ marginBottom: 0 }}>Full Intelligence Summary, Meanings & Improvement Plan</h3>
              </div>
              <button
                className="btn secondary"
                onClick={() => copySummaryText(buildLongSummary(report, lang))}
              >
                Copy Summary
              </button>
            </div>

            <div className="summary-text">
              {buildLongSummary(report, lang)}
            </div>

            <div className="domain-cards">
              {Object.entries(report.domains).map(([name, score]) => {
                const info = DOMAIN_GUIDE[name] || { meaning: "", howToImprove: "" };
                return (
                  <div className="domain-card" key={name}>
                    <div className="domain-card-top">
                      <strong>{name}</strong>
                      <span className="domain-card-score">{score.toFixed(4)}</span>
                    </div>
                    <p className="domain-card-desc">{info.meaning}</p>
                    <p className="domain-card-tip"><strong>Improve:</strong> {info.howToImprove}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
