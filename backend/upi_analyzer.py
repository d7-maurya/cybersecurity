import re
import random
from datetime import datetime

def analyze_upi_screenshot(image_data=None, filename=None):
    """
    Analyzes a UPI payment screenshot for authenticity and extracts details.
    In a real-world scenario, this would use OCR (pytesseract/easyocr) to extract text.
    For this modular implementation, we provide the parsing and analysis logic.
    """
    
    # Mock OCR Extraction (In real use, replace with OCR logic)
    # We simulate extraction to show how the parser works
    extracted_text = "Transaction Successful\nAmount: ₹1,500.00\nTo: merchant@upi\nTransaction ID: 123456789012\nDate: 07 May 2026, 10:30 AM"
    
    # Results structure
    analysis = {
        "details": {
            "amount": None,
            "upi_id": None,
            "transaction_id": None,
            "timestamp": None,
            "status": "Unknown"
        },
        "authenticity_score": 100,
        "warnings": [],
        "recommendations": [],
        "is_suspicious": False
    }

    # 1. Parsing Logic (Regex based)
    # Amount
    amount_match = re.search(r'(?:₹|Rs\.?|INR)\s?([\d,]+\.?\d*)', extracted_text)
    if amount_match:
        analysis["details"]["amount"] = amount_match.group(1)
    
    # UPI ID
    upi_id_match = re.search(r'([a-zA-Z0-9.\-_]+@[a-zA-Z0-9]+)', extracted_text)
    if upi_id_match:
        analysis["details"]["upi_id"] = upi_id_match.group(1)
        
    # Transaction ID
    tx_id_match = re.search(r'(?:Transaction|TXN|Ref)\s?(?:ID|No\.?)?\s?:?\s?(\d{10,12})', extracted_text, re.IGNORECASE)
    if tx_id_match:
        analysis["details"]["transaction_id"] = tx_id_match.group(1)
    
    # Status
    if "successful" in extracted_text.lower() or "paid" in extracted_text.lower() or "completed" in extracted_text.lower():
        analysis["details"]["status"] = "Success"
    elif "pending" in extracted_text.lower():
        analysis["details"]["status"] = "Pending"
    elif "failed" in extracted_text.lower():
        analysis["details"]["status"] = "Failed"

    # Timestamp
    # Simple regex for date-time
    date_match = re.search(r'(\d{1,2}\s+[a-zA-Z]{3,9}\s+\d{4})', extracted_text)
    if date_match:
        analysis["details"]["timestamp"] = date_match.group(1)

    # 2. Authenticity Analysis (Risk Scoring)
    
    # Check for missing critical details
    missing_fields = []
    if not analysis["details"]["transaction_id"]: missing_fields.append("Transaction ID")
    if not analysis["details"]["amount"]: missing_fields.append("Amount")
    
    if missing_fields:
        analysis["authenticity_score"] -= 20 * len(missing_fields)
        analysis["warnings"].append(f"Missing critical details: {', '.join(missing_fields)}")
        analysis["is_suspicious"] = True

    # Check for suspicious transaction ID (e.g., repeating numbers)
    if analysis["details"]["transaction_id"]:
        if len(set(analysis["details"]["transaction_id"])) < 4:
            analysis["authenticity_score"] -= 30
            analysis["warnings"].append("Transaction ID looks procedurally generated (low entropy)")
            analysis["is_suspicious"] = True

    # Check for text alignment/OCR confidence (Simulated)
    # In a real OCR system, we'd get confidence scores per word
    ocr_confidence = 0.95 # Mock high confidence
    if ocr_confidence < 0.85:
        analysis["authenticity_score"] -= 15
        analysis["warnings"].append("Low text clarity detected, could be a result of editing")

    # Inconsistent alignment (Simulated)
    is_misaligned = False
    if is_misaligned:
        analysis["authenticity_score"] -= 25
        analysis["warnings"].append("Inconsistent text alignment detected (possible tampering)")

    # Final Score adjustment
    analysis["authenticity_score"] = max(0, min(100, analysis["authenticity_score"]))

    # Recommendations
    if analysis["authenticity_score"] > 80:
        analysis["recommendations"].append("Screenshot appears legitimate. However, always verify the payment in your bank statement/app.")
    elif analysis["authenticity_score"] > 50:
        analysis["recommendations"].append("Exercise caution. Some details are missing or unclear. Verify transaction ID manually.")
    else:
        analysis["recommendations"].append("HIGH RISK: Multiple red flags detected. Do not provide goods/services until payment is confirmed in your bank account.")

    return analysis
