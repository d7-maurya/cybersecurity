from flask import Flask, request, jsonify
from flask_cors import CORS
from url_analyzer import analyze_url
from password_analyzer import analyze_password
from email_analyzer import analyze_email
from vulnerability_analyzer import analyze_vulnerability
from network_analyzer import analyze_network
from identity_analyzer import scan_footprint, analyze_app_permissions
from fraud_analyzer import analyze_fraud
from upi_analyzer import analyze_upi_screenshot

app = Flask(__name__)
CORS(app)  # Allow frontend to communicate with backend

@app.route('/api/check-url', methods=['POST'])
def check_url():
    data = request.get_json()
    if not data or 'url' not in data:
        return jsonify({"error": "No URL provided"}), 400
    
    url = data['url'].strip()
    mode = data.get('mode', 'normal')
    lang = data.get('lang', 'en')
    
    if not url:
        return jsonify({"error": "URL cannot be empty"}), 400

    result = analyze_url(url, mode=mode, lang=lang)
    return jsonify(result), 200

@app.route('/api/check-password', methods=['POST'])
def check_password():
    data = request.get_json()
    if not data or 'password' not in data:
        return jsonify({"error": "No password provided"}), 400
    
    password = data['password']
    mode = data.get('mode', 'normal')
    lang = data.get('lang', 'en')
    
    if not password:
        return jsonify({"error": "Password cannot be empty"}), 400

    result = analyze_password(password, mode=mode, lang=lang)
    return jsonify(result), 200

@app.route('/api/check-email', methods=['POST'])
def check_email():
    data = request.get_json()
    if not data or 'email' not in data:
        return jsonify({"error": "No email text provided"}), 400
    
    email_text = data['email'].strip()
    mode = data.get('mode', 'normal')
    lang = data.get('lang', 'en')
    
    if not email_text:
        return jsonify({"error": "Email text cannot be empty"}), 400

    result = analyze_email(email_text, mode=mode, lang=lang)
    return jsonify(result), 200

@app.route('/api/check-vulnerability', methods=['POST'])
def check_vulnerability():
    data = request.get_json()
    if not data or 'content' not in data:
        return jsonify({"error": "No content provided"}), 400
    
    content = data['content']
    mode = data.get('mode', 'normal')
    lang = data.get('lang', 'en')
    
    result = analyze_vulnerability(content, mode=mode, lang=lang)
    return jsonify(result), 200

@app.route('/api/check-network', methods=['POST'])
def check_network():
    data = request.get_json()
    target = data.get('target', 'localhost')
    mode = data.get('mode', 'normal')
    lang = data.get('lang', 'en')
    
    result = analyze_network(target, mode=mode, lang=lang)
    return jsonify(result), 200

@app.route('/api/scan-footprint', methods=['POST'])
def footprint():
    data = request.get_json()
    identifier = data.get('identifier', '')
    result = scan_footprint(identifier)
    return jsonify(result), 200

@app.route('/api/analyze-app', methods=['POST'])
def app_risk():
    data = request.get_json()
    name = data.get('name', '')
    perms = data.get('permissions', [])
    result = analyze_app_permissions(name, perms)
    return jsonify(result), 200

@app.route('/api/check-fraud', methods=['POST'])
def fraud():
    data = request.get_json()
    text = data.get('text', '')
    result = analyze_fraud(text)
    return jsonify(result), 200

@app.route('/api/check-upi-screenshot', methods=['POST'])
def check_upi_screenshot():
    # In a real app, we'd handle the file upload:
    # file = request.files['screenshot']
    # result = analyze_upi_screenshot(image_data=file.read())
    
    # For this modular demo, we simulate the analysis
    result = analyze_upi_screenshot()
    return jsonify(result), 200

if __name__ == "__main__":
    app.run(debug=True, port=5000)
