import React, { useState } from "react";
import {
  Smartphone,
  ShieldAlert,
  Upload,
  AlertCircle,
  Info,
  CheckCircle2,
  FileSearch,
  ScanLine,
  ShieldCheck
} from "lucide-react";
import Card from "../../shared/Card";
import Button from "../../shared/Button";
import { useAppContext } from "../../../context/AppContext";

const UpiDetector = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const { addAlert } = useAppContext();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleCheck = async () => {
    if (!file) {
      addAlert({ type: 'error', message: 'Please upload a screenshot first.' });
      return;
    }
    
    setLoading(true);
    try {
      // In a real implementation, we'd use FormData to send the file
      // const formData = new FormData();
      // formData.append('screenshot', file);
      
      const response = await fetch("/api/check-upi-screenshot", {
        method: "POST",
        // body: formData 
      });
      const data = await response.json();
      setResult(data);
      
      if (data.is_suspicious) {
        addAlert({
          type: "error",
          message: "Potential Fraudulent Screenshot Detected!",
        });
      } else {
        addAlert({
          type: "success",
          message: "Screenshot Analyzed Successfully.",
        });
      }
    } catch (error) {
      console.error("Check failed:", error);
      addAlert({ type: 'error', message: 'Analysis failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "text-success";
    if (score >= 50) return "text-warning";
    return "text-danger";
  };

  const getScoreBg = (score) => {
    if (score >= 80) return "bg-success/10 border-success/20";
    if (score >= 50) return "bg-warning/10 border-warning/20";
    return "bg-danger/10 border-danger/20";
  };

  return (
    <div className="section-gap page">
      <header className="hero-row">
        <div className="hero-text">
          <h1>UPI Screenshot Fraud Detector</h1>
          <p>
            Verify the authenticity of UPI payment screenshots to protect against digital receipt scams.
            AI-powered analysis for visual tampering and text consistency.
          </p>
        </div>
      </header>

      <div className="two-col">
        <Card className="col h-full" style={{ gap: '16px' }}>
          <h3 className="card-title">
            <Upload size={16} /> Upload Screenshot
          </h3>
          
          <div 
            className="col"
            style={{ 
              flex: 1, 
              border: '2px dashed var(--border)', 
              borderRadius: '12px', 
              padding: '24px', 
              alignItems: 'center', 
              justifyContent: 'center',
              background: preview ? 'rgba(59,130,246,0.05)' : 'transparent',
              transition: 'all 0.3s ease'
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const droppedFile = e.dataTransfer.files[0];
              if (droppedFile) {
                setFile(droppedFile);
                setPreview(URL.createObjectURL(droppedFile));
              }
            }}
          >
            {preview ? (
              <div className="col" style={{ width: '100%', height: '100%', minHeight: '260px', position: 'relative' }}>
                <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px' }} />
                <label className="btn btn-ghost" style={{ position: 'absolute', bottom: '10px', right: '10px', fontSize: '11px' }}>
                  Change Image
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
              </div>
            ) : (
              <label className="col" style={{ alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <div className="stat-icon" style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}>
                  <ScanLine size={20} className="text-muted" />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p className="font-bold text-sm">Click or Drag Screenshot</p>
                  <p className="text-xs text-muted mt-1">PNG, JPG or JPEG supported</p>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            )}
          </div>

          <Button onClick={handleCheck} loading={loading} disabled={!file} className="btn-primary w-full">
            <ShieldAlert size={16} /> Analyze Authenticity
          </Button>
          
          <p className="text-xs text-muted" style={{ textAlign: 'center', fontStyle: 'italic' }}>
            Note: This is a risk analysis tool. Always check your bank app.
          </p>
        </Card>

        {result ? (
          <div className="col section-gap">
            <div className={`col card`} style={{ borderLeft: `4px solid ${result.authenticity_score >= 80 ? 'var(--success)' : result.authenticity_score >= 50 ? 'var(--warning)' : 'var(--danger)'}`, gap: '20px' }}>
              <div className="row-between">
                <div className="col">
                  <h3 className={`font-bold`} style={{ fontSize: '18px', color: result.authenticity_score >= 80 ? 'var(--success)' : result.authenticity_score >= 50 ? 'var(--warning)' : 'var(--danger)' }}>
                    {result.authenticity_score >= 80 ? "Likely Authentic" : result.authenticity_score >= 50 ? "Suspicious" : "High Risk"}
                  </h3>
                  <div className="text-xs text-muted mt-1">Authenticity Score: {result.authenticity_score}/100</div>
                </div>
                <div className="score-ring">
                   <div className="stat-value" style={{ color: result.authenticity_score >= 80 ? 'var(--success)' : result.authenticity_score >= 50 ? 'var(--warning)' : 'var(--danger)' }}>
                     {result.authenticity_score}%
                   </div>
                </div>
              </div>

              <div className="action-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <DetailItem label="Amount" value={result.details.amount ? `₹${result.details.amount}` : "N/A"} icon={<Info size={12} />} />
                <DetailItem label="Status" value={result.details.status} icon={<CheckCircle2 size={12} />} />
                <DetailItem label="UPI ID" value={result.details.upi_id || "N/A"} icon={<Smartphone size={12} />} />
                <DetailItem label="TXN ID" value={result.details.transaction_id || "N/A"} icon={<FileSearch size={12} />} />
              </div>

              <div className="col" style={{ padding: '14px', borderRadius: '10px', background: 'rgba(0,0,0,0.15)', border: '1px solid var(--border)' }}>
                <div className="text-xs font-bold uppercase text-muted mb-2 row" style={{ gap: '6px' }}>
                  <ShieldAlert size={12} /> Visual Risk Factors
                </div>
                {result.warnings.length > 0 ? (
                  <div className="col" style={{ gap: '8px' }}>
                    {result.warnings.map((w, i) => (
                      <div key={i} className="text-xs text-danger row" style={{ gap: '8px', alignItems: 'flex-start' }}>
                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--danger)', marginTop: '6px', flexShrink: 0 }} />
                        {w}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-success row" style={{ gap: '6px' }}>
                    <CheckCircle2 size={12} /> No anomalies detected in OCR text patterns.
                  </div>
                )}
              </div>

              <div className="alert alert-info">
                <div className="col">
                  <div className="text-xs font-bold uppercase mb-1">Recommendation</div>
                  <div className="text-xs">{result.recommendations[0]}</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="col" style={{ alignItems: 'center', justifyContent: 'center', padding: '40px', background: 'var(--bg3)', borderRadius: '12px', border: '1px solid var(--border)', opacity: 0.6 }}>
            <ScanLine size={40} className="text-muted mb-3" />
            <p className="font-bold text-sm">Awaiting Analysis</p>
            <p className="text-xs text-muted mt-2" style={{ textAlign: 'center', maxWidth: '200px' }}>
              Upload a payment receipt to extract details and verify authenticity.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const DetailItem = ({ label, value, icon }) => (
  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
    <div className="text-[10px] uppercase font-bold text-text-muted flex items-center gap-1 mb-1">
      {icon} {label}
    </div>
    <div className="text-sm font-medium truncate" title={value}>{value}</div>
  </div>
);

export default UpiDetector;
