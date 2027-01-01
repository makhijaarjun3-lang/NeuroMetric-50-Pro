# NeuroMetric 50 Pro (React 18 + Python 2PL IRT on Vercel)

- **Frontend (`index.html`, `styles.css`, `app.jsx`)**: React 18 glassmorphism UI with smooth live millisecond timer, SVG Radar chart, and 4-decimal KPI cards.
- **Backend (`api/calculate.py`)**: Python Serverless Function using a **2-Parameter Logistic Item Response Theory (2PL IRT)** model solved via **Newton-Raphson optimization** to compute latent ability (`theta`), standard error, 95% confidence interval, processing-speed index, latency variance, and Gaussian percentile.
- **Config (`vercel.json`)**: Zero-config Vercel deployment.
