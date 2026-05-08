import React from 'react';
import {
  ShieldCheck, Zap, Activity, Target,
  Globe, Search, CreditCard, Smartphone, QrCode, Lock,
  AlertTriangle, TrendingUp, History
} from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import Card from '../../shared/Card';
import Button from '../../shared/Button';

const ScoreRing = ({ score }) => {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 70 ? 'var(--success)' : score >= 40 ? 'var(--warning)' : 'var(--danger)';

  return (
    <div className="score-ring" style={{ width: 140, height: 140 }}>
      <svg width={140} height={140}>
        <circle cx={70} cy={70} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={10} />
        <circle
          cx={70} cy={70} r={r} fill="none"
          stroke={color} strokeWidth={10}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${color})`, transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="score-label">
        <span style={{ fontSize: 30, fontWeight: 800, color }}>{score}</span>
        <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>/ 100</span>
      </div>
    </div>
  );
};

const SecurityDashboard = () => {
  const { history, setActiveView, behavioralRisk, isOffline } = useAppContext();

  const stats = [
    { label: 'Security Score',  value: '88%',    icon: ShieldCheck, color: 'var(--primary)',  bg: 'rgba(59,130,246,0.12)' },
    { label: 'Threats Blocked', value: '14',      icon: Zap,         color: 'var(--warning)', bg: 'rgba(245,158,11,0.12)' },
    { label: 'System Health',   value: 'Optimal', icon: Activity,    color: 'var(--success)', bg: 'rgba(16,185,129,0.12)' },
    { label: 'Behavioral Risk', value: behavioralRisk || 'Low', icon: Target, color: behavioralRisk === 'High' ? 'var(--danger)' : 'var(--success)', bg: 'rgba(16,185,129,0.08)' },
  ];

  const actions = [
    { id: 'url',          label: 'URL Scan',       icon: Globe,       desc: 'Phishing check' },
    { id: 'footprint',    label: 'Footprint',       icon: Search,      desc: 'Leak detection' },
    { id: 'fraud',        label: 'Fraud Detect',   icon: CreditCard,  desc: 'Scam patterns' },
    { id: 'app-risk',     label: 'App Audit',      icon: Smartphone,  desc: 'Permission risk' },
    { id: 'auth',         label: '2FA Advisor',    icon: Lock,        desc: 'Auth strategy' },
    { id: 'quishing',     label: 'QR Scan',        icon: QrCode,      desc: 'QR phishing' },
    { id: 'vulnerability',label: 'Vuln Check',     icon: AlertTriangle, desc: 'Code injection' },
    { id: 'network',      label: 'Network',        icon: Activity,    desc: 'Security audit' },
  ];

  return (
    <div className="page flex flex-col gap-6">
      {/* Hero */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <div style={{ marginBottom: 4, fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Status: {isOffline ? '⚠ Offline Mode' : '✓ All Systems Operational'}
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Welcome to CyberGuard AI</h1>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 20, maxWidth: 480 }}>
            Your AI-powered cybersecurity ecosystem is active. 8 attack vectors are being monitored in real-time.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Button onClick={() => setActiveView('training')}>Start Simulation</Button>
            <Button variant="ghost" onClick={() => window.print()}>Export Report</Button>
          </div>
        </div>
        <ScoreRing score={88} />
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: s.bg, color: s.color }}>
              <s.icon size={22} />
            </div>
            <div>
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions" icon={Zap}>
        <div className="action-grid">
          {actions.map(a => (
            <div key={a.id} className="action-card" onClick={() => setActiveView(a.id)}>
              <div className="icon-wrap"><a.icon size={20} /></div>
              <div>
                <div className="action-label">{a.label}</div>
                <div className="action-desc">{a.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Threat Feed */}
        <Card title="Threat Intelligence" icon={AlertTriangle}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="alert alert-danger">
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--danger)', marginBottom: 2 }}>Critical: Chrome Zero-Day</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Immediate browser update recommended across all endpoints.</div>
              </div>
            </div>
            <div className="alert alert-warning">
              <TrendingUp size={16} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--warning)', marginBottom: 2 }}>Rising: Bank SMS Phishing</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>New wave of SMS lures impersonating banks. Enable MFA.</div>
              </div>
            </div>
            <div className="alert alert-info">
              <ShieldCheck size={16} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--primary)', marginBottom: 2 }}>Info: QR Code Scams Up 34%</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Quishing attacks targeting public locations increasing globally.</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card title="Recent Activity" icon={History}>
          {history.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--muted)', fontSize: 13 }}>
              No scans yet — use a tool to get started.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {history.slice(0, 5).map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{item.type}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }} title={item.value}>
                      {item.value?.length > 35 ? item.value.slice(0, 35) + '…' : item.value}
                    </div>
                  </div>
                  <span className={`badge ${item.classification === 'Safe' ? 'badge-success' : 'badge-danger'}`}>
                    {item.classification}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default SecurityDashboard;
