import re

def rule_based_phishing_check(url):
    risk_score = 0
    reasons = []

    # 1. Check URL length
    if len(url) > 75:
        risk_score += 20
        reasons.append("URL length is unusually long.")

    # 2. Check for IP address instead of domain
    # Regex to match basic IPv4 structures
    if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url):
        risk_score += 40
        reasons.append("Contains an IP address instead of a domain name.")

    # 3. Check for special characters
    if '@' in url:
        risk_score += 25
        reasons.append("Contains special character '@' which is extremely suspicious in URLs.")
    
    if url.count('-') >= 3:
        risk_score += 15
        reasons.append("Multiple hyphens used, commonly seen in fake domains.")

    # 4. Check suspicious keywords
    suspicious_keywords = ['login', 'verify', 'update', 'secure', 'account', 'banking', 'authenticate', 'free']
    found_keywords = [kw for kw in suspicious_keywords if kw in url.lower()]
    if found_keywords:
        risk_score += 20
        reasons.append(f"Contains suspicious keywords: {', '.join(found_keywords)}.")

    # 5. Check HTTPS
    if not url.startswith('https'):
        risk_score += 15
        reasons.append("Does not use secure HTTPS protocol.")

    # Final logic
    risk_score = min(risk_score, 100)
    classification = "Suspicious" if risk_score >= 50 else "Safe"
    
    if risk_score == 0:
        reasons.append("No obvious suspicious indicators found.")

    return {
        "classification": classification,
        "score": risk_score,
        "reasons": reasons
    }

def evaluate_password_strength(password):
    score = 0
    suggestions = []

    # 1. Length
    length = len(password)
    if length >= 12:
        score += 30
    elif length >= 8:
        score += 15
        suggestions.append("Increase password length to at least 12 characters.")
    else:
        suggestions.append("Password is too short. Minimum recommended length is 8 characters.")

    # 2. Uppercase letters
    if re.search(r'[A-Z]', password):
        score += 20
    else:
        suggestions.append("Add uppercase letters.")

    # 3. Lowercase letters
    if re.search(r'[a-z]', password):
        score += 15
    else:
        suggestions.append("Add lowercase letters.")

    # 4. Numbers
    if re.search(r'[0-9]', password):
        score += 15
    else:
        suggestions.append("Add numbers.")

    # 5. Special Characters
    if re.search(r'[^A-Za-z0-9]', password):
        score += 20
    else:
        suggestions.append("Add special characters (e.g., !, @, #, $, %).")

    # Final Evaluation
    score = min(score, 100)
    if score >= 80:
        strength = "Strong"
    elif score >= 50:
        strength = "Medium"
    else:
        strength = "Weak"
        
    if not suggestions:
        suggestions.append("Great password! Keep it secure.")

    return {
        "strength": strength,
        "score": score,
        "suggestions": suggestions
    }
