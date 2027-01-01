# NeuroMetric v7 — Multi-Framework Cognitive & Psychometric Assessment

NeuroMetric v7 is an editorial, print-inspired web application and serverless Python scoring engine that measures cognitive performance, multiple intelligences, triarchic reasoning, and behavioral quotients in a single session. It pairs a **React 18 (browser JSX via Babel Standalone)** frontend with a **Vercel Python Serverless Function (`api/calculate.py`)**, and includes a client-side fallback scorer so the UI remains usable even if the API is unreachable.

---

## Table of Contents

1. [Overview & Design Philosophy](#overview--design-philosophy)
2. [What NeuroMetric v7 Calculates](#what-neurometric-v7-calculates)
3. [Precision & Accuracy Upgrades](#precision--accuracy-upgrades)
4. [Project Structure](#project-structure)
5. [Data Flow & Scoring Pipeline](#data-flow--scoring-pipeline)
6. [API Reference (`POST /api/calculate`)](#api-reference-post-apicalculate)
7. [Question Bank Architecture (63 Items)](#question-bank-architecture-63-items)
8. [Frontend Features & UX Details](#frontend-features--ux-details)
9. [Local Development & Deployment](#local-development--deployment)
10. [Limitations, Ethics & Psychometric Notes](#limitations-ethics--psychometric-notes)

---

## Overview & Design Philosophy

Rather than relying on generic dark-glass SaaS templates, neon gradients, or heavy radial glows, v7 uses a **paper-and-ink editorial aesthetic**:

- **Surface & Palette:** Warm paper (`#f4f1ea`), crisp sheet cards (`#fbfaf7`), ink text (`#17191c`), hairline dividers, subtle hard offset shadows, and cobalt blue (`#1d4ed8`) reserved for interactive accents.
- **Typography:** **Fraunces** (editorial serif headings), **Plus Jakarta Sans** (body and controls), and **IBM Plex Mono** (timers, tabular KPIs, and precision scores).
- **Zero-Build Frontend:** `index.html` loads React 18, ReactDOM 18, and Babel Standalone directly so static hosts and Vercel can serve the app without a bundler step.
- **Resilient Backend:** Primary scoring runs in `api/calculate.py`; if a request fails or runs on a static-only host, `app.jsx` falls back to `computeFallback()`.

---

## What NeuroMetric v7 Calculates

### 1. Howard Gardner's 9 Multiple Intelligences (`0–200` scale)
Each domain score blends difficulty-weighted accuracy, item discrimination, response-time budget ratio, and confidence calibration:

- **Logical-Mathematical:** Equations, abstract patterns, cause-and-effect chains.
- **Linguistic:** Verbal and written precision, nuance, persuasion, synthesis.
- **Interpersonal:** Social cues, tone and body language, collaboration, negotiation.
- **Intrapersonal:** Self-awareness, metacognition, emotional regulation, inner drive.
- **Musical:** Pitch, rhythm, polyrhythms, harmony, acoustic structure.
- **Visual-Spatial:** 3D visualization, mental rotation, geometry, maps.
- **Bodily-Kinesthetic:** Proprioception, balance, motor timing, hand-eye coordination.
- **Naturalist:** Ecological patterns, classification, environmental trade-offs.
- **Existential:** Meaning, ethics, epistemology, philosophical trade-offs.

### 2. Robert Sternberg's Triarchic Theory (`0–200` scale)
- **Analytical:** Evaluating, comparing, debugging, structured deduction.
- **Creative:** Novel framing, cross-domain analogies, handling unfamiliar constraints.
- **Practical:** Real-world execution, adaptation, stakeholder alignment.

Direct tagged items are scored first; if a pillar has no direct responses in a custom payload, a weighted Gardner projection fallback is used.

### 3. Quotients & General Factor (`g`)
- **General Intelligence (`g_factor_iq` / Composite IQ):** Mean `100`, SD `15` (clamped `55–168`), with a **95% confidence interval** (`iq_ci_95`) and Gaussian **population percentile**.
- **Emotional Quotient (`eq`):** Weighted blend of Intrapersonal (`0.55`) and Interpersonal (`0.45`) performance.
- **Social Quotient (`sq`):** Dedicated `SQ`-tagged items blended with Interpersonal signal.
- **Adversity Quotient (`aq`):** Dedicated `AQ`-tagged items plus consistency index and split-half endurance/fatigue delta.

### 4. Composite & Speed Indices
- `gardner_mean_index`: Mean across all 9 Gardner domains.
- `triarchic_mean_index`: Mean across all 3 Sternberg pillars.
- `total_intelligence_index`: Weighted composite (`0.45 * Gardner + 0.25 * Triarchic + 0.30 * mean(EQ, SQ, AQ)`).
- `processing_speed_index` (`psi`): Calibrated speed index factoring average latency, latency standard deviation, and impulsive clicks.

---

## Precision & Accuracy Upgrades

1. **2PL-MAP IRT (Newton-Raphson with Gaussian Prior):** `estimate_theta_2pl_map()` estimates latent ability `theta` and posterior SD with a Gaussian prior so sparse or extreme response vectors remain statistically calibrated.
2. **Item Parameters (`difficulty`, `discrimination`, `guessing`):** Each response carries item-level weights instead of flat 1-point counting.
3. **Confidence Calibration (`1–5`):** Users select confidence per item during the quiz; scoring rewards calibration (high confidence on correct items, low confidence on incorrect items).
4. **Anti-Guessing & Latency Budgets:** Response times are compared against a difficulty-scaled budget (`3400 * difficulty` ms), and ultra-fast `< 650ms` responses trigger an impulsive-guessing penalty.
5. **Consistency & Fatigue Diagnostics:** Tracks log-RT standard deviation (`log_rt_sd`), impulsive count (`<650ms`), stalled count (`>35s`), split-half accuracy delta (`fatigue_acc_delta_pct`), and `consistency_index` (`0–100`).

---

## Project Structure

- `index.html`: Entry document, Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `IBM Plex Mono`), React 18/Babel UMD scripts, and `app.jsx` mount.
- `styles.css`: Editorial paper theme, ledger KPI grids, responsive breakpoints, radar/bar styling, and section cards.
- `app.jsx`: 63-item calibrated bank, live millisecond timer, confidence selector, SVG Radar chart, multi-language UI (`en`, `hinglish`, `hi`), JSON export, long coaching summary, and API fallback.
- `api/calculate.py`: Vercel Python serverless handler (`BaseHTTPRequestHandler`) implementing `estimate_theta_2pl_map`, `compute_consistency_metrics`, `compute_domain_score`, and `compute_report`.
- `vercel.json`: Vercel v2 configuration with `cleanUrls: true`.
- `logo.svg`: Brand mark asset.
- `README.md`: Project documentation.

---

## Data Flow & Scoring Pipeline

```text
[User answers item + confidence + ms timer]
                  │
                  ▼
      app.jsx builds responses[]
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
POST /api/calculate    (on network/5xx error)
api/calculate.py       computeFallback()
        │                   │
        └─────────┬─────────┘
                  ▼
   Render KPIs, Radar, Bars, Cards,
   Long Summary, JSON Export
```

---

## API Reference (`POST /api/calculate`)

### Request Body
```json
{
  "responses": [
    {
      "id": 1,
      "domain": "Logical-Mathematical",
      "triarchic": "Analytical",
      "quotient": "g",
      "correct": true,
      "difficulty": 1.1,
      "discrimination": 1.3,
      "guessing": 0.25,
      "confidence": 4,
      "latency_ms": 2410.5
    }
  ]
}
```

### Response Fields (Summary)
- `engine`, `theta_ability`, `theta_std_error`
- `composite_iq`, `iq_ci_95`, `percentile`
- `total_intelligence_index`, `gardner_mean_index`, `triarchic_mean_index`, `processing_speed_index`
- `accuracy_pct`, `correct_count`, `total_questions`, `total_time_seconds`, `avg_time_ms`, `latency_std_ms`
- `diagnostics`: `log_rt_sd`, `impulsive_count`, `stalled_count`, `fatigue_acc_delta_pct`, `consistency_index`, `guess_penalty`
- `gardner`, `triarchic`, `quotients`, `domains`

---

## Question Bank Architecture (63 Items)

`QUESTIONS` contains **9 Gardner domains x 7 items = 63 calibrated multiple-choice questions**, each annotated with a `triarchic` pillar, `quotient` probe (`g`, `EQ`, `SQ`, `AQ`), `diff`, `disc`, and `guessing`.

---

## Frontend Features & UX Details

- **Language Switcher:** `English`, `Hinglish`, and `Hindi` for report summaries and header controls.
- **Demo Mode:** `"Run Demo Report"` generates simulated responses to test the full reporting pipeline.
- **Export & Copy:** Full JSON report download (`neurometric-v7-report.json`) and one-click summary copy.

---

## Local Development & Deployment

### Deploy on Vercel
1. Extract the ZIP and place the `neurometric-50` folder in your Git repository or Vercel project root.
2. Vercel detects `index.html` and the `api/calculate.py` serverless function automatically.
3. Once deployed, `/api/calculate` serves live scoring requests.

### Local Static Preview (Frontend Only)
```bash
python3 -m http.server 8080
```
Note: A static-only local server does not execute `/api/calculate`, so the app automatically uses `computeFallback()`.

---

## Limitations, Ethics & Psychometric Notes

- This project is designed for **educational exploration and self-reflection**; it is not a substitute for clinical diagnostics, hiring assessments, or validated norm-referenced psychometric instruments.
- Always interpret `iq_ci_95` and `consistency_index` alongside accuracy, especially for short sessions or simulated demo runs.
