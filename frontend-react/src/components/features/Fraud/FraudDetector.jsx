import React, { useState } from "react";
import {
  CreditCard,
  ShieldAlert,
  MessageSquare,
  AlertCircle,
  Info,
} from "lucide-react";
import Card from "../../shared/Card";
import Button from "../../shared/Button";
import { useAppContext } from "../../../context/AppContext";

const FraudDetector = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const { addAlert } = useAppContext();

  const handleCheck = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const response = await fetch("/api/check-fraud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await response.json();
      setResult(data);
      if (data.score > 50) {
        addAlert({
          type: "error",
          message: "Financial Scam Pattern Detected!",
        });
      }
    } catch (error) {
      console.error("Check failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <header>
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <CreditCard className="text-primary" /> Financial Fraud Detector
        </h2>
        <p className="text-text-muted mt-2">
          Scan messages for OTP requests, fake job offers, or lottery scams.
        </p>
      </header>

      <Card>
        <div className="flex flex-col gap-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste message text here (e.g. 'Your bank account is blocked, call now...')"
            className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-primary/50"
          />
          <Button onClick={handleCheck} loading={loading} className="w-full">
            <ShieldAlert size={18} className="mr-2" /> Detect Fraud Patterns
          </Button>
        </div>
      </Card>

      {result && (
        <div
          className={`p-6 rounded-2xl border slide-up ${result.color === "danger" ? "bg-danger/10 border-danger/20" : "bg-success/10 border-success/20"}`}
        >
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle
              className={
                result.color === "danger" ? "text-danger" : "text-success"
              }
            />
            <h3
              className={`text-xl font-bold ${result.color === "danger" ? "text-danger" : "text-success"}`}
            >
              {result.status}
            </h3>
          </div>
          <p className="text-sm mb-6">{result.explanation}</p>

          <div className="p-4 rounded-xl bg-black/20 border border-white/5">
            <h4 className="text-xs font-bold uppercase text-text-muted mb-2 flex items-center gap-2">
              <Info size={14} /> Scam Characteristics
            </h4>
            {result.patterns.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {result.patterns.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1 bg-danger/20 text-danger rounded-full text-[10px] font-bold"
                  >
                    {p}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-text-muted">Safe message detected.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FraudDetector;
