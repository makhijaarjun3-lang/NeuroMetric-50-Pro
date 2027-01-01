from http.server import BaseHTTPRequestHandler
import json
import math

DOMAINS = [
    "Fluid IQ",
    "Linguistic",
    "Logical-Math",
    "Spatial",
    "Musical",
    "Bodily-Kinesthetic",
    "Interpersonal",
    "Intrapersonal",
]


def estimate_theta_irt(responses, max_iter=25):
    """Estimate latent ability theta via Newton-Raphson (2PL IRT model)."""
    theta = 0.0
    for _ in range(max_iter):
        grad = 0.0
        hess = 0.0
        for r in responses:
            a = 1.15  # discrimination parameter
            b = (float(r.get("difficulty", 1.0)) - 1.05) * 3.0  # difficulty logit
            u = 1.0 if r.get("correct") else 0.0
            p = 1.0 / (1.0 + math.exp(-a * (theta - b)))
            p = min(max(p, 1e-6), 1.0 - 1e-6)
            grad += a * (u - p)
            hess -= (a * a) * p * (1.0 - p)
        if abs(hess) < 1e-6:
            break
        step = grad / hess
        theta -= max(-0.5, min(0.5, step))
        if abs(step) < 1e-5:
            break
    se = 1.0 / math.sqrt(max(1e-4, -hess)) if 'hess' in locals() and hess < 0 else 0.35
    return theta, se


def compute_report(responses):
    if not responses:
        return {"error": "No responses provided."}

    latencies = [float(r.get("latency_ms", 0.0)) for r in responses]
    n = len(responses)
    total_time_ms = sum(latencies)
    avg_time_ms = total_time_ms / n
    variance = sum((x - avg_time_ms) ** 2 for x in latencies) / max(1, n - 1)
    std_ms = math.sqrt(variance)

    correct_count = sum(1 for r in responses if r.get("correct"))
    accuracy = correct_count / n

    theta, se = estimate_theta_irt(responses)
    speed_adj = max(-0.45, min(0.65, (3600.0 - avg_time_ms) / 5500.0))
    iq = 100.0 + (theta * 15.0) + (speed_adj * 8.0)
    iq = max(55.0, min(165.0, iq))
    ci_half = 1.96 * se * 15.0

    z = (iq - 100.0) / 15.0
    percentile = 0.5 * (1.0 + math.erf(z / math.sqrt(2.0))) * 100.0
    psi = max(60.0, min(155.0, 118.0 - (avg_time_ms - 2200.0) / 110.0 - (std_ms / 1600.0)))

    domain_scores = {}
    for d in DOMAINS:
        sub = [r for r in responses if r.get("domain") == d]
        w_tot = sum(float(r.get("difficulty", 1.0)) for r in sub)
        w_got = sum(float(r.get("difficulty", 1.0)) for r in sub if r.get("correct"))
        acc = (w_got / w_tot) if w_tot > 0 else 0.0
        d_avg = sum(float(r.get("latency_ms", 0.0)) for r in sub) / (len(sub) or 1)
        speed_bonus = max(-8.0, min(12.0, (6000.0 - d_avg) / 500.0))
        domain_scores[d] = round(max(0.0, min(200.0, acc * 155.0 + 35.0 + speed_bonus)), 4)

    total_index = sum(domain_scores.values()) / len(DOMAINS)

    return {
        "engine": "NeuroMetric Precision Scoring Profile",
        "theta_ability": round(theta, 5),
        "theta_std_error": round(se, 5),
        "composite_iq": round(iq, 4),
        "iq_ci_95": [round(iq - ci_half, 4), round(iq + ci_half, 4)],
        "percentile": round(percentile, 4),
        "total_intelligence_index": round(total_index, 4),
        "processing_speed_index": round(psi, 4),
        "accuracy_pct": round(accuracy * 100.0, 4),
        "correct_count": correct_count,
        "total_questions": n,
        "total_time_seconds": round(total_time_ms / 1000.0, 4),
        "avg_time_ms": round(avg_time_ms, 4),
        "latency_std_ms": round(std_ms, 4),
        "domains": domain_scores,
    }


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        content_len = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_len)
        try:
            payload = json.loads(body.decode("utf-8"))
            report = compute_report(payload.get("responses", []))
            status = 200
        except Exception as exc:
            report = {"error": str(exc)}
            status = 400
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(report).encode("utf-8"))
      
