import React, { useState } from "react";
import {
  Search,
  Shield,
  AlertCircle,
  CheckCircle,
  ExternalLink,
  Mail,
} from "lucide-react";
import { useAppContext } from "../../../context/AppContext";
import Card from "../../shared/Card";
import Button from "../../shared/Button";

const FootprintScanner = () => {
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const { addAlert, addXp } = useAppContext();

  const handleScan = async () => {
    if (!identifier.trim()) return;
    setLoading(true);
    try {
      const response = await fetch("/api/scan-footprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier }),
      });
      const data = await response.json();
      setResult(data);
      if (data.score > 50) {
        addAlert({
          type: "warning",
          message: `High exposure found for ${identifier}!`,
        });
      } else {
        addXp(15, "Privacy Conscious");
      }
    } catch (error) {
      console.error("Scan failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <header>
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <Search className="text-primary" /> Digital Footprint Scanner
        </h2>
        <p className="text-text-muted mt-2">
          Check if your email or username is exposed in public data leaks or
          across social platforms.
        </p>
      </header>

      <Card>
        <div className="flex flex-col gap-4">
          <div className="relative">
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter email or username..."
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-12 text-sm focus:outline-none focus:border-primary/50"
            />
            <Mail className="absolute left-4 top-4 text-text-muted" size={20} />
          </div>
          <Button onClick={handleScan} loading={loading} className="w-full">
            Analyze Exposure Risk
          </Button>
        </div>
      </Card>

      {result && (
        <div
          className={`p-6 rounded-2xl border ${result.color === "danger" ? "bg-danger/10 border-danger/20" : "bg-success/10 border-success/20"} slide-up`}
        >
          <div className="flex items-center justify-between mb-6">
            <h3
              className={`text-xl font-bold ${result.color === "danger" ? "text-danger" : "text-success"}`}
            >
              {result.status} ({result.score}/100)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-bold mb-3 uppercase tracking-widest text-text-muted">
                Exposure Found On
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.exposure.length > 0 ? (
                  result.exposure.map((plat, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/10 rounded-full text-xs flex items-center gap-2"
                    >
                      <AlertCircle size={12} className="text-warning" /> {plat}
                    </span>
                  ))
                ) : (
                  <p className="text-sm italic text-text-muted">
                    No public exposures found.
                  </p>
                )}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-3 uppercase tracking-widest text-text-muted">
                Recommendations
              </h4>
              <ul className="space-y-2">
                {result.recommendations.map((rec, i) => (
                  <li
                    key={i}
                    className="text-xs text-text-muted flex items-start gap-2"
                  >
                    <CheckCircle size={14} className="text-primary shrink-0" />{" "}
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FootprintScanner;
