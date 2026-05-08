import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import UrlScanner from './components/features/Scanner/UrlScanner';
import PasswordAnalyzer from './components/features/Scanner/PasswordAnalyzer';
import EmailScanner from './components/features/Scanner/EmailScanner';
import SimulationLab from './components/features/Training/SimulationLab';
import SecurityProfile from './components/features/Profile/SecurityProfile';
import ChatWidget from './components/features/Assistant/ChatWidget';
import SecurityDashboard from './components/features/Dashboard/SecurityDashboard';
import VulnerabilityScanner from './components/features/Scanner/VulnerabilityScanner';
import NetworkShield from './components/features/Network/NetworkShield';
import IncidentWizard from './components/features/IncidentResponse/IncidentWizard';
import QuishingAnalyzer from './components/features/Identity/QuishingAnalyzer';
import AppRiskAnalyzer from './components/features/Identity/AppRiskAnalyzer';
import FootprintScanner from './components/features/Identity/FootprintScanner';
import FraudDetector from './components/features/Fraud/FraudDetector';
import UpiDetector from './components/features/Fraud/UpiDetector';
import AuthAdvisor from './components/features/Auth/AuthAdvisor';
import { useAppContext } from './context/AppContext';
import {
  Menu, Moon, Sun, Mic, Globe, Activity, AlertCircle, ShieldCheck
} from 'lucide-react';

const PAGE_TITLES = {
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
  'upi-detector': 'UPI Fraud Detector',
  quishing:      'QR / Quishing Analyzer',
  incident:      'Incident Response',
  password:      'Password Analyzer',
  profile:       'Security Profile',
};

function App() {
  const {
    activeView, alerts,
    theme, toggleTheme,
    lang, setLang,
    voiceEnabled, toggleVoice,
    isOffline,
  } = useAppContext();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':     return <SecurityDashboard />;
      case 'url':           return <UrlScanner />;
      case 'vulnerability': return <VulnerabilityScanner />;
      case 'network':       return <NetworkShield />;
      case 'email':         return <EmailScanner />;
      case 'password':      return <PasswordAnalyzer />;
      case 'incident':      return <IncidentWizard />;
      case 'training':      return <SimulationLab />;
      case 'profile':       return <SecurityProfile />;
      case 'footprint':     return <FootprintScanner />;
      case 'app-risk':      return <AppRiskAnalyzer />;
      case 'fraud':         return <FraudDetector />;
      case 'upi-detector':  return <UpiDetector />;
      case 'auth':          return <AuthAdvisor />;
      case 'quishing':      return <QuishingAnalyzer />;
      default:              return <SecurityDashboard />;
    }
  };

  return (
    <div className="app-shell">
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <Sidebar
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main area */}
      <div className="main-area">
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-left">
            {/* Mobile hamburger */}
            <button
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              title="Open menu"
            >
              <Menu size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <ShieldCheck size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
              <span className="topbar-title">{PAGE_TITLES[activeView] || 'CyberGuard AI'}</span>
            </div>

            <span className="badge badge-success hide-mobile" style={{ flexShrink: 0 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
              {isOffline ? 'Offline' : 'Fortified'}
            </span>
          </div>

          <div className="topbar-right">
            <button
              className="btn-icon hide-mobile"
              onClick={toggleVoice}
              title={voiceEnabled ? 'Disable voice' : 'Enable voice'}
              style={{ color: voiceEnabled ? 'var(--primary)' : undefined }}
            >
              <Mic size={16} />
            </button>

            <div className="hide-mobile" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '6px 10px',
            }}>
              <Globe size={13} style={{ color: 'var(--muted)' }} />
              <select
                value={lang}
                onChange={e => setLang(e.target.value)}
                style={{
                  background: 'transparent', border: 'none', outline: 'none',
                  color: 'var(--text)', fontSize: 13, cursor: 'pointer',
                }}
              >
                <option value="en">EN</option>
                <option value="hi">हिन्दी</option>
                <option value="hinglish">Hinglish</option>
              </select>
            </div>

            <button
              className="btn-icon"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </header>

        {/* Toast alerts */}
        <div className="toast-container">
          {alerts.map(alert => (
            <div
              key={alert.id}
              className={`toast ${alert.type === 'error' ? 'alert-danger' : 'alert-info'}`}
            >
              <AlertCircle size={16} style={{ flexShrink: 0, color: alert.type === 'error' ? 'var(--danger)' : 'var(--primary)' }} />
              <span>{alert.message}</span>
            </div>
          ))}
        </div>

        {/* Page content */}
        <main className="content">
          <div className="page">{renderView()}</div>
        </main>
      </div>

      <ChatWidget />
    </div>
  );
}

export default App;
