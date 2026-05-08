import random

def scan_footprint(identifier, mode='normal', lang='en'):
    """
    Simulates a digital footprint scan using a mock dataset.
    """
    platforms = [
        {"name": "Facebook", "found": random.choice([True, False])},
        {"name": "LinkedIn", "found": random.choice([True, False])},
        {"name": "Twitter/X", "found": random.choice([True, False])},
        {"name": "Adobe Leak (2013)", "found": random.choice([True, False])},
        {"name": "Canva Leak (2019)", "found": random.choice([True, False])},
        {"name": "Wattpad Leak (2020)", "found": random.choice([True, False])},
    ]
    
    found_platforms = [p['name'] for p in platforms if p['found']]
    risk_score = len(found_platforms) * 15
    risk_score = min(risk_score, 100)
    
    if risk_score > 60:
        status = "High Exposure"
        color = "danger"
    elif risk_score > 30:
        status = "Moderate Risk"
        color = "warning"
    else:
        status = "Low Exposure"
        color = "success"

    recommendations = [
        "Enable 2FA on all identified platforms.",
        "Change passwords for leaked accounts immediately.",
        "Avoid using the same password across multiple sites.",
        "Request data deletion from unused platforms (GDPR/CCPA)."
    ]

    return {
        "identifier": identifier,
        "score": risk_score,
        "status": status,
        "color": color,
        "exposure": found_platforms,
        "recommendations": recommendations
    }

def analyze_app_permissions(app_name, permissions):
    """
    Analyzes app risk based on requested permissions.
    """
    high_risk_map = {
        "camera": "Camera",
        "microphone": "Microphone",
        "mic": "Microphone",
        "location": "Location",
        "gps": "Location",
        "contacts": "Contacts",
        "sms": "SMS",
        "storage": "Storage",
        "files": "Storage"
    }
    
    found_high_risk = []
    for p in permissions:
        normalized = p.strip().lower()
        if normalized in high_risk_map:
            found_high_risk.append(high_risk_map[normalized])
    
    # Remove duplicates
    found_high_risk = list(set(found_high_risk))
    
    risk_level = "Low"
    score = len(found_high_risk) * 20
    if len(found_high_risk) > 3:
        risk_level = "High"
    elif len(found_high_risk) >= 1:
        risk_level = "Medium"
        
    return {
        "app": app_name,
        "risk_level": risk_level,
        "score": min(score, 100),
        "high_risk_permissions": found_high_risk,
        "explanation": f"This app requests access to {', '.join(found_high_risk)}. If these aren't core to the app's function, it poses a privacy risk." if found_high_risk else "No high-risk permissions detected."
    }
