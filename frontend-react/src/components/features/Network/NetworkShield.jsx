import React, { useState } from "react";
import {
  Activity,
  Globe,
  Wifi,
  Shield,
  Server,
  AlertTriangle,
} from "lucide-react";
import { useAppContext } from "../../../context/AppContext";
import Card from "../../shared/Card";
import Button from "../../shared/Button";

const NetworkShield = () => {
  const [target, setTarget] = useState("localhost");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const { lang, mode, addHistory, addXp } = useAppContext();

  const handleAudit = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/check-network", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, lang, mode }),
      });
      const data = await response.json();
      setResult(data);
      addHistory({
        type: "Network Audit",
        value: target,
        classification:
          data.status === "Protected" ? "Safe" : "Action Required",
      });
      addXp(25, "Network Guardian");
    } catch (error) {
      console.error("Audit failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <header>
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <Activity className="text-primary" /> Network Shield
        </h2>
        <p className="text-text-muted mt-2">
          Monitor network status and audit port vulnerabilities to secure your
          connection.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 flex flex-col gap-6">
          <Card title="Audit Config">
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-text-muted uppercase">
                  Target Host
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 pl-10 text-sm focus:outline-none focus:border-primary/50"
                  />
                  <Globe
                    className="absolute left-3 top-3 text-text-muted"
                    size={18}
                  />
                </div>
              </div>
              <Button
                onClick={handleAudit}
                loading={loading}
                className="w-full"
              >
                <Shield size={18} className="mr-2" /> Scan Network
              </Button>
            </div>
          </Card>

          <Card title="Live Status">
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-success/5 border border-success/10">
                <div className="flex items-center gap-3">
                  <Wifi size={16} className="text-success" />
                  <span className="text-sm font-semibold">Firewall Active</span>
                </div>
                <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-3">
                  <Server size={16} className="text-primary" />
                  <span className="text-sm font-semibold">VPN Tunneling</span>
                </div>
                <span className="text-[10px] font-bold text-primary">
                  ENCRYPTED
                </span>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {result ? (
            <div className="flex flex-col gap-6 slide-up">
              <div
                className={`p-6 rounded-2xl border ${result.color === "danger" ? "bg-danger/10 border-danger/20" : "bg-success/10 border-success/20"}`}
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  Network Audit: {result.status}
                </h3>
                <p className="text-sm text-text-muted mb-4">
                  {result.explanation}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.ports.map((port, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 rounded-xl bg-black/20 border border-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-text-muted">
                          {port.port}
                        </span>
                        <span className="text-sm font-bold">
                          {port.service}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${port.status === "Open" ? "bg-warning/20 text-warning" : "bg-white/10 text-text-muted"}`}
                        >
                          {port.status}
                        </span>
                        {port.risk === "High" && (
                          <AlertTriangle size={14} className="text-danger" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center glass-card border-dashed">
              <Activity size={48} className="text-white/10 mb-4" />
              <p className="text-text-muted font-semibold">
                Run an audit to see network details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NetworkShield;
