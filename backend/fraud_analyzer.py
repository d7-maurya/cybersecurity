import re

def analyze_fraud(text):
    """
    Detects financial fraud patterns in messages/text.
    """
    patterns = {
        "OTP Request": r"(?i)(OTP|one[- ]time[- ]password|verification code).*(send|share|tell|give)",
        "Fake Job Offer": r"(?i)(work from home|salary|part-time|weekly pay|telegram).*(urgent|hiring|contact)",
        "Lottery Scam": r"(?i)(won|winner|prize|lottery|draw|jackpot).*(claim|fee|congratulations)",
        "Urgent Bank Action": r"(?i)(bank|account|KYC|blocked|suspended).*(click|verify|update).*(within|immediately|hours)",
    }

    found_frauds = []
    risk_score = 0
    
    for fraud_type, pattern in patterns.items():
        if re.search(pattern, text):
            found_frauds.append(fraud_type)
            risk_score += 35

    risk_score = min(risk_score, 100)
    
    if risk_score > 70:
        status = "Definite Scam"
        color = "danger"
    elif risk_score > 30:
        status = "Suspicious"
        color = "warning"
    else:
        status = "Safe"
        color = "success"

    return {
        "score": risk_score,
        "status": status,
        "color": color,
        "patterns": found_frauds,
        "explanation": f"Detected indicators of: {', '.join(found_frauds)}" if found_frauds else "No common fraud patterns detected."
    }
