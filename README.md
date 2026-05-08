# CyberGuard - Phishing Detection & Password Strength Analyzer

CyberGuard is a full-stack web application designed for cybersecurity awareness. It features a rule-based and machine-learning powered Phishing URL Detector, along with a real-time Password Strength Analyzer.

## Features
- **Phishing URL Detection**: Analyzes URLs for length, special characters, use of IP addresses, and suspicious keywords. Includes an optional Machine Learning layer.
- **Password Strength Analyzer**: Evaluates password strength based on length, character variety (uppercase, lowercase, numbers, special characters), and provides actionable feedback.
- **Cybersecurity-themed UI**: Modern, responsive, dark-mode focused interface with real-time feedback.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Python, Flask
- **Machine Learning**: scikit-learn, pandas (optional)

## Project Structure
```
cybersecurity/
├── backend/
│   ├── app.py                  # Main Flask application
│   ├── requirements.txt        # Python dependencies
│   └── models/
│       ├── train_model.py      # Script to train a simple ML model
│       └── phishing_dataset.csv# Sample dataset for training
├── frontend/
│   ├── index.html              # Main UI
│   ├── css/
│   │   └── style.css           # Styling
│   └── js/
│       └── script.js           # Frontend logic
└── README.md
```

## How to Run

### 1. Setup Backend
1. Open a terminal and navigate to the `backend` folder.
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. (Optional) Train the Machine Learning model:
   ```bash
   cd models
   python train_model.py
   cd ..
   ```
5. Run the Flask Server:
   ```bash
   python app.py
   ```
   The backend will run on `http://127.0.0.1:5000`.

### 2. Run Frontend
The frontend consists of static files. You can just double-click the `index.html` file in your browser, or run a simple local server in the `frontend` directory:
```bash
cd frontend
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.
