import React, { useState } from "react";
import {
  Smartphone,
  ShieldCheck,
  AlertTriangle,
  Info,
  List,
} from "lucide-react";
import Card from "../../shared/Card";
import Button from "../../shared/Button";

const AppRiskAnalyzer = () => {
  const [appName, setAppName] = useState("");
  const [selectedPerms, setSelectedPerms] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const permissions = [
    "Camera",
    "Microphone",
    "Location",
    "Contacts",
    "SMS",
    "Storage",
    "Bluetooth",
    "NFC",
  ];

  const togglePerm = (perm) => {
    setSelectedPerms((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm],
    );
  };

  const handleAnalyze = async () => {
    if (!appName || selectedPerms.length === 0) return;
    setLoading(true);
    try {
      const response = await fetch("/api/analyze-app", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: appName, permissions: selectedPerms }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <header>
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <Smartphone className="text-primary" /> App Risk Analyzer
        </h2>
        <p className="text-text-muted mt-2">
          Audit mobile or desktop app permissions to identify potential privacy
          invasions.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="App Configuration">
          <div className="flex flex-col gap-4 mt-4">
            <input
              type="text"
              placeholder="App Name (e.g. TikTok, WhatsApp)"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none"
            />

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-text-muted uppercase">
                Requested Permissions
              </label>
              <div className="grid grid-cols-2 gap-2">
                {permissions.map((perm) => (
                  <button
                    key={perm}
                    onClick={() => togglePerm(perm)}
                    className={`p-2 rounded text-xs border transition-all ${selectedPerms.includes(perm) ? "bg-primary/20 border-primary text-primary" : "bg-white/5 border-white/10 text-text-muted"}`}
                  >
                    {perm}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleAnalyze}
              loading={loading}
              className="w-full"
            >
              Analyze Risk Level
            </Button>
          </div>
        </Card>

        {result ? (
          <div
            className={`p-6 rounded-2xl border slide-up ${result.risk_level === "High" ? "bg-danger/10 border-danger/20" : result.risk_level === "Medium" ? "bg-warning/10 border-warning/20" : "bg-success/10 border-success/20"}`}
          >
            <h3
              className={`text-xl font-bold mb-4 flex items-center gap-2 ${result.risk_level === "High" ? "text-danger" : "text-success"}`}
            >
              {result.risk_level === "High" ? (
                <AlertTriangle />
              ) : (
                <ShieldCheck />
              )}
              {result.risk_level} Risk Detected
            </h3>
            <p className="text-sm leading-relaxed mb-4">{result.explanation}</p>

            {result.high_risk_permissions.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase text-text-muted mb-2">
                  Flagged Permissions
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.high_risk_permissions.map((p) => (
                    <span
                      key={p}
                      className="px-2 py-1 bg-black/20 rounded text-[10px] font-bold text-danger"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="glass-card flex flex-col items-center justify-center border-dashed p-12 text-center opacity-50">
            <List size={48} className="mb-4" />
            <p className="text-sm font-bold">
              Select permissions to start analysis
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppRiskAnalyzer;
