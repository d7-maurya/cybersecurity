import random
from explanation_engine import generate_explanation

def analyze_network(target='localhost', mode='normal', lang='en'):
    """
    Simulates a network security scan.
    """
    # Mocking a network scan for demonstration purposes
    # In a real app, this would use nmap or socket checks
    
    ports = [
        {"port": 21, "service": "FTP", "status": "Closed", "risk": "Low"},
        {"port": 22, "service": "SSH", "status": "Open", "risk": "Medium"},
        {"port": 80, "service": "HTTP", "status": "Open", "risk": "Low"},
        {"port": 443, "service": "HTTPS", "status": "Open", "risk": "Secure"},
        {"port": 3306, "service": "MySQL", "status": "Filtered", "risk": "High"},
    ]
    
    # Randomize some results for realism in demo
    for p in ports:
        if random.random() > 0.8:
            p['status'] = "Open"
            p['risk'] = "High" if p['port'] in [21, 3306] else "Medium"

    open_ports = [p for p in ports if p['status'] == "Open"]
    risk_score = len(open_ports) * 20
    risk_score = min(risk_score, 100)

    if risk_score > 60:
        status = "Warning"
        color = "danger"
    elif risk_score > 20:
        status = "Fair"
        color = "warning"
    else:
        status = "Protected"
        color = "success"

    explanation_list = generate_explanation(
        ["Open Port"] if open_ports else [],
        "network",
        mode=mode, 
        lang=lang
    )
    explanation = " ".join(explanation_list) if explanation_list else "Your network perimeter looks secure. No dangerous ports are exposed."

    return {
        "target": target,
        "status": status,
        "score": risk_score,
        "color": color,
        "ports": ports,
        "explanation": explanation
    }
