from http.server import BaseHTTPRequestHandler
import json
import math

GARDNER_DOMAINS = [
    "Logical-Mathematical",
    "Linguistic",
    "Interpersonal",
    "Intrapersonal",
    "Musical",
    "Visual-Spatial",
    "Bodily-Kinesthetic",
    "Naturalist",
    "Existential",
]

TRIARCHIC_PILLARS = ["Analytical", "Creative", "Practical"]

QUOTIENTS = ["g_factor_iq", "eq", "sq", "aq"]


def clamp(val, lo, hi):
    return max(lo, min(hi, val))


def estimate_theta_2pl_map(responses, prior_mean=0.0, prior_sd=1.0, max_iter=35):
    """Maximum A Posteriori (MAP) 2PL IRT estimation via Newton-Raphson.
    Includes a Gaussian prior N(prior_mean, prior_sd^2) so sparse or extreme
    response vectors stay statistically calibrated.
    """
    theta = prior_mean
    inv_var = 1.0 / (prior_sd * prior_sd)
    hess = -inv_var
    for _ in range(max_iter):
        grad = -(theta - prior_mean) * inv_var
        hess = -inv_var
        for r in responses:
            a = clamp(float(r.get("discrimination", 1.15)), 0.5, 2.5)
            b = (clamp(float(r.get("difficulty", 1.0)), 0.5, 1.8) - 1.05) * 3.0
            guess = clamp(float(r.get("guessing", 0.25)), 0.0, 0.5)
            u = 1.0 if r.get("correct") else 0.0
            # 3PL-aware probability with 2PL derivative approximation for stability
            logistic = 1.0 / (1.0 + math.exp(-clamp(a * (theta - b), -20.0, 20.0)))
            p = guess + (1.0 - guess) * logistic
            p = clamp(p, 1e-6, 1.0 - 1e-6)
            slope_scale = (1.0 - guess) * logistic * (1.0 - logistic)
            grad += a * (u - p) * ((1.0 - guess) / max(1e-5, 1.0 - guess * 0.5))
            hess -= (a * a) * slope_scale * (p * (1.0 - p)) / max(1e-4, logistic * (1.0 - logistic))
        if abs(hess) < 1e-5:
            break
        step = clamp(grad / hess, -0.45, 0.45)
        theta = clamp(theta - step, -3.5, 3.5)
        if abs(step) < 1e-5:
            break
    posterior_sd = 1.0 / math.sqrt(max(1e-4, -hess))
    return theta, posterior_sd


def compute_consistency_metrics(responses):
    """Compute response-time consistency, impulsive-guessing penalty,
    and fatigue/drift slope across the test session.
    """
    n = len(responses)
    latencies = [max(50.0, float(r.get("latency_ms", 2500.0))) for r in responses]
    log_lat = [math.log(x) for x in latencies]
    mean_log = sum(log_lat) / n
    var_log = sum((x - mean_log) ** 2 for x in log_lat) / max(1, n - 1)
    sd_log = math.sqrt(var_log)

    # Detect rushed/impulsive answers (< 650ms) and extreme stalls (> 35000ms)
    impulsive = sum(1 for ms in latencies if ms < 650.0)
    stalled = sum(1 for ms in latencies if ms > 35000.0)
    guess_rate = impulsive / n

    # Split-half fatigue / accuracy drift
    mid = max(1, n // 2)
    first_half = responses[:mid]
    second_half = responses[mid:] if n > 1 else responses
    acc_1 = sum(1 for r in first_half if r.get("correct")) / len(first_half)
    acc_2 = sum(1 for r in second_half if r.get("correct")) / len(second_half)
    fatigue_delta = (acc_2 - acc_1) * 100.0

    # Reliability / consistency index (0-100)
    consistency = clamp(
        100.0 - (sd_log * 34.0) - (guess_rate * 55.0) - (stalled * 2.5),
        15.0,
        99.9,
    )
    return {
        "log_rt_sd": round(sd_log, 4),
        "impulsive_count": impulsive,
        "stalled_count": stalled,
        "fatigue_acc_delta_pct": round(fatigue_delta, 4),
        "consistency_index": round(consistency, 4),
        "guess_penalty": clamp(guess_rate * 0.35, 0.0, 0.25),
    }


def compute_domain_score(sub_items):
    if not sub_items:
        return 100.0
    weighted_total = 0.0
    weighted_earned = 0.0
    speed_scores = []
    confidence_scores = []
    for r in sub_items:
        diff = clamp(float(r.get("difficulty", 1.0)), 0.5, 1.8)
        disc = clamp(float(r.get("discrimination", 1.15)), 0.5, 2.5)
        weight = diff * (0.65 + 0.35 * disc)
        correct = 1.0 if r.get("correct") else 0.0
        ms = clamp(float(r.get("latency_ms", 3000.0)), 100.0, 60000.0)
        # Expected difficulty-adjusted time budget (ms)
        budget = 3400.0 * diff
        rt_ratio = budget / ms
        # Reward calibrated speed; penalize ultra-fast random guessing
        if ms < 600.0 and not correct:
            rt_score = 0.25
        elif ms < 600.0 and correct:
            rt_score = 0.65
        else:
            rt_score = clamp(0.5 + 0.35 * math.log2(clamp(rt_ratio, 0.25, 3.0)), 0.15, 1.0)

        conf = clamp(float(r.get("confidence", 3.0)), 1.0, 5.0) / 5.0
        # Calibration reward: high confidence when right, low when wrong
        cal = 1.0 - abs(correct - conf) * 0.35

        weighted_total += weight
        weighted_earned += weight * (0.78 * correct + 0.14 * rt_score + 0.08 * cal)
        speed_scores.append(rt_score)
        confidence_scores.append(cal)

    raw_ratio = weighted_earned / max(1e-6, weighted_total)
    avg_speed = sum(speed_scores) / len(speed_scores)
    # Map to 0-200 calibrated scale centered near 100
    score = 35.0 + raw_ratio * 135.0 + (avg_speed - 0.55) * 32.0
    return round(clamp(score, 0.0, 200.0), 4)


def compute_report(responses):
    if not responses:
        return {"error": "No responses provided."}

    n = len(responses)
    latencies = [max(50.0, float(r.get("latency_ms", 0.0))) for r in responses]
    total_time_ms = sum(latencies)
    avg_time_ms = total_time_ms / n
    variance = sum((x - avg_time_ms) ** 2 for x in latencies) / max(1, n - 1)
    std_ms = math.sqrt(variance)

    correct_count = sum(1 for r in responses if r.get("correct"))
    accuracy = correct_count / n

    diag = compute_consistency_metrics(responses)
    theta, se = estimate_theta_2pl_map(responses)

    # 1. Howard Gardner's 9 Multiple Intelligences (0-200)
    gardner_scores = {}
    for d in GARDNER_DOMAINS:
        sub = [r for r in responses if r.get("domain") == d]
        gardner_scores[d] = compute_domain_score(sub)

    # 2. Robert Sternberg's Triarchic Theory (0-200)
    triarchic_scores = {}
    for p in TRIARCHIC_PILLARS:
        sub = [r for r in responses if r.get("triarchic") == p]
        if sub:
            triarchic_scores[p] = compute_domain_score(sub)
        else:
            # Fallback weighted projection from Gardner domains
            if p == "Analytical":
                triarchic_scores[p] = round((gardner_scores["Logical-Mathematical"] + gardner_scores["Visual-Spatial"]) / 2.0, 4)
            elif p == "Creative":
                triarchic_scores[p] = round((gardner_scores["Musical"] + gardner_scores["Existential"] + gardner_scores["Linguistic"]) / 3.0, 4)
            else:
                triarchic_scores[p] = round((gardner_scores["Interpersonal"] + gardner_scores["Bodily-Kinesthetic"] + gardner_scores["Naturalist"]) / 3.0, 4)

    # 3. Quotients & General Factor (g)
    speed_adj = clamp((3800.0 - avg_time_ms) / 5500.0, -0.45, 0.55)
    g_iq = 100.0 + (theta * 15.0) + (speed_adj * 6.0) - (diag["guess_penalty"] * 18.0)
    g_iq = clamp(g_iq, 55.0, 168.0)
    ci_half = clamp(1.96 * se * 15.0, 2.5, 16.0)

    # EQ (Emotional Quotient)
    eq_raw = gardner_scores["Intrapersonal"] * 0.55 + gardner_scores["Interpersonal"] * 0.45
    eq_score = round(clamp(eq_raw, 0.0, 200.0), 4)

    # SQ (Social Quotient)
    sq_items = [r for r in responses if r.get("quotient") == "SQ"]
    sq_base = compute_domain_score(sq_items) if sq_items else gardner_scores["Interpersonal"]
    sq_score = round(clamp(sq_base * 0.72 + gardner_scores["Interpersonal"] * 0.28, 0.0, 200.0), 4)

    # AQ (Adversity Quotient)
    aq_items = [r for r in responses if r.get("quotient") == "AQ"]
    aq_base = compute_domain_score(aq_items) if aq_items else gardner_scores["Intrapersonal"]
    endurance_bonus = clamp(diag["fatigue_acc_delta_pct"] * 0.35, -12.0, 12.0)
    aq_score = round(clamp(aq_base * 0.65 + diag["consistency_index"] * 0.85 + endurance_bonus, 0.0, 200.0), 4)

    z = (g_iq - 100.0) / 15.0
    percentile = 0.5 * (1.0 + math.erf(z / math.sqrt(2.0))) * 100.0
    psi = clamp(118.0 - (avg_time_ms - 2400.0) / 120.0 - (std_ms / 1800.0) - (diag["impulsive_count"] * 1.4), 60.0, 155.0)

    total_gardner_index = sum(gardner_scores.values()) / len(GARDNER_DOMAINS)
    total_triarchic_index = sum(triarchic_scores.values()) / len(TRIARCHIC_PILLARS)
    composite_index = (
        total_gardner_index * 0.45
        + total_triarchic_index * 0.25
        + ((eq_score + sq_score + aq_score) / 3.0) * 0.30
    )

    return {
        "engine": "NeuroMetric Precision Scoring Profile v7 (2PL-MAP IRT + Triarchic + Quotients)",
        "theta_ability": round(theta, 5),
        "theta_std_error": round(se, 5),
        "composite_iq": round(g_iq, 4),
        "iq_ci_95": [round(g_iq - ci_half, 4), round(g_iq + ci_half, 4)],
        "percentile": round(percentile, 4),
        "total_intelligence_index": round(composite_index, 4),
        "gardner_mean_index": round(total_gardner_index, 4),
        "triarchic_mean_index": round(total_triarchic_index, 4),
        "processing_speed_index": round(psi, 4),
        "accuracy_pct": round(accuracy * 100.0, 4),
        "correct_count": correct_count,
        "total_questions": n,
        "total_time_seconds": round(total_time_ms / 1000.0, 4),
        "avg_time_ms": round(avg_time_ms, 4),
        "latency_std_ms": round(std_ms, 4),
        "diagnostics": diag,
        "gardner": gardner_scores,
        "triarchic": triarchic_scores,
        "quotients": {
            "g_factor_iq": round(g_iq, 4),
            "eq": eq_score,
            "sq": sq_score,
            "aq": aq_score,
        },
        "domains": gardner_scores,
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
        
