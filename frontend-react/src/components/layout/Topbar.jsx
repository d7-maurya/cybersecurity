import React from 'react';
import { Globe, Moon, Sun, Mic, Activity } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const Topbar = () => {
  const { theme, toggleTheme, lang, setLang, voiceEnabled, toggleVoice, isOffline, activeView } = useAppContext();

  const titles = {
    dashboard:     'Dashboard',
    url:           'URL Scanner',
    email:         'Email Analyzer',
    vulnerability: 'Vulnerability Scanner',
    network:       'Network Shield',
    training:      'Training Lab',
    auth:          '2FA & Auth Advisor',
    footprint:     'Digital Footprint Scanner',
    'app-risk':    'App Risk Audit',
    fraud:         'Fraud Detector',
    quishing:      'QR / Quishing Analyzer',
    incident:      'Incident Response',
    password:      'Password Analyzer',
    profile:       'Security Profile',
  };

  return (
    <header className="topbar">
      <span className="topbar-title">{titles[activeView] || 'CyberGuard AI'}</span>

      <div className="topbar-controls">
        {isOffline && (
          <span className="badge badge-danger">
            <Activity size={10} /> Offline
          </span>
        )}

        <button
          onClick={toggleVoice}
          className={`btn btn-icon btn-ghost ${voiceEnabled ? 'text-primary' : ''}`}
          title="Toggle Voice"
          style={{ color: voiceEnabled ? 'var(--primary)' : undefined }}
        >
          <Mic size={16} />
        </button>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 8, padding: '6px 10px'
        }}>
          <Globe size={14} style={{ color: 'var(--muted)' }} />
          <select
            value={lang}
            onChange={e => setLang(e.target.value)}
            style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 13, cursor: 'pointer' }}
          >
            <option value="en">EN</option>
            <option value="hi">हिन्दी</option>
            <option value="hinglish">Hinglish</option>
          </select>
        </div>

        <button onClick={toggleTheme} className="btn btn-icon btn-ghost" title="Toggle Theme">
          {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
};

export default Topbar;
