import React, { useState } from 'react';
import {
  LayoutDashboard, Globe, Mail, ShieldAlert, Network, Gamepad2,
  Lock, Settings, ShieldCheck, Smartphone, CreditCard, QrCode,
  ChevronLeft, ChevronRight, Key, Search, X
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const NAV = [
  { id: 'dashboard',     label: 'Dashboard',       icon: LayoutDashboard },
  { id: 'url',           label: 'URL Scanner',      icon: Globe },
  { id: 'email',         label: 'Email Analyzer',   icon: Mail },
  { id: 'vulnerability', label: 'Vulnerability',    icon: ShieldAlert },
  { id: 'network',       label: 'Network Shield',   icon: Network },
  { id: 'training',      label: 'Training Lab',     icon: Gamepad2 },
  { id: 'auth',          label: '2FA & Auth',       icon: Lock },
];

const TOOLS = [
  { id: 'footprint',  label: 'Footprint Scanner', icon: Search },
  { id: 'app-risk',   label: 'App Risk Audit',    icon: Smartphone },
  { id: 'fraud',      label: 'Fraud Detector',    icon: CreditCard },
  { id: 'upi-detector', label: 'UPI Fraud Detector', icon: Smartphone },
  { id: 'quishing',   label: 'QR / Quishing',     icon: QrCode },
  { id: 'incident',   label: 'Incident Response', icon: ShieldCheck },
  { id: 'password',   label: 'Password Audit',    icon: Key },
];

// Expose a way for App to open sidebar on mobile
export let openSidebar = null;

const Sidebar = ({ mobileOpen, onClose }) => {
  const { activeView, setActiveView } = useAppContext();
  const [collapsed, setCollapsed] = useState(false);

  const go = (id) => {
    setActiveView(id);
    if (onClose) onClose(); // close on mobile after tap
  };

  const NavItem = ({ item }) => (
    <div
      className={`nav-item ${activeView === item.id ? 'active' : ''}`}
      onClick={() => go(item.id)}
      title={collapsed ? item.label : ''}
    >
      <item.icon size={17} />
      {!collapsed && <span>{item.label}</span>}
    </div>
  );

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon"><ShieldCheck size={16} /></div>
        {!collapsed && <span>CyberGuard AI</span>}
        {/* Close button on mobile */}
        {mobileOpen && !collapsed && (
          <button onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', display: 'flex' }}>
            <X size={18} />
          </button>
        )}
      </div>

      <div className="sidebar-section">
        {!collapsed && <div className="sidebar-label">Main Menu</div>}
        {NAV.map(item => <NavItem key={item.id} item={item} />)}

        <div style={{ margin: '12px 0 4px', borderTop: '1px solid var(--border)' }} />
        {!collapsed && <div className="sidebar-label">Security Tools</div>}
        {TOOLS.map(item => <NavItem key={item.id} item={item} />)}
      </div>

      <div className="sidebar-footer">
        <div className="nav-item" title="Settings" onClick={() => go('profile')}>
          <Settings size={17} />
          {!collapsed && <span>Settings</span>}
        </div>
        <div
          className="nav-item"
          onClick={() => setCollapsed(c => !c)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          {!collapsed && <span>Collapse</span>}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
