import React, { useState, useEffect, useRef } from 'react';
import { Shield, Moon, Sun, Globe, Zap, Menu, X, Mic, ChevronDown, Activity } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import Button from '../shared/Button';

const Navbar = () => {
  const { theme, toggleTheme, lang, setLang, mode, setMode, activeView, setActiveView, voiceEnabled, toggleVoice, isOffline } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navItems = [
    { label: 'Dashboard', id: 'dashboard' },
    { label: 'URL Scan', id: 'url' },
    { label: 'Vulnerability', id: 'vulnerability' },
    { label: 'Network', id: 'network' },
    { label: 'Email', id: 'email' },
    { label: 'Training', id: 'training' },
    { label: '2FA & Auth', id: 'auth' },
  ];

  const moreTools = [
    { label: 'Footprint Scanner', id: 'footprint' },
    { label: 'App Risk Audit', id: 'app-risk' },
    { label: 'Fraud Detector', id: 'fraud' },
    { label: 'Quishing Scan', id: 'quishing' },
    { label: 'Incident Response', id: 'incident' },
    { label: 'Password Strength', id: 'password' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-6 py-4 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-3 text-2xl font-bold font-mono cursor-pointer group"
          onClick={() => setActiveView('dashboard')}
        >
          <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-all border border-primary/30">
            <Shield className="text-primary" />
          </div>
          <span className="text-gradient">
            CyberGuard AI
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2">
          {navItems.map(item => (
            <button 
              key={item.id} 
              onClick={() => setActiveView(item.id)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${activeView === item.id ? 'bg-primary/10 text-primary border border-primary/20' : 'text-text-muted hover:text-text hover:bg-white/5'}`}
            >
              {item.label}
            </button>
          ))}
          
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center gap-1 ${moreTools.some(t => t.id === activeView) ? 'bg-primary/10 text-primary border border-primary/20' : 'text-text-muted hover:text-text hover:bg-white/5'}`}
            >
              More Tools <ChevronDown size={14} className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 glass backdrop-blur-2xl border border-white/10 rounded-xl py-2 shadow-2xl animate-slide-up">
                {moreTools.map(tool => (
                  <button
                    key={tool.id}
                    onClick={() => {
                      setActiveView(tool.id);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-bold hover:bg-white/5 transition-colors flex items-center justify-between ${activeView === tool.id ? 'text-primary' : 'text-text-muted'}`}
                  >
                    {tool.label}
                    {activeView === tool.id && <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_var(--primary-glow)]"></div>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-4 border-l border-white/10 pl-6 ml-2">
          {isOffline && <div className="flex items-center gap-1 text-[10px] bg-danger/20 text-danger px-2 py-1 rounded-full font-bold">
            <Activity size={10}/> OFFLINE
          </div>}
          
          <button onClick={toggleVoice} className={`p-2 rounded-lg transition-all ${voiceEnabled ? 'bg-primary/20 text-primary border border-primary/30' : 'text-text-muted hover:text-text bg-white/5'}`}>
            <Mic size={18} />
          </button>

          <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-1.5 border border-white/10">
            <Globe size={14} className="text-text-muted" />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              className="bg-transparent text-xs font-bold outline-none cursor-pointer text-text"
            >
              <option value="en">EN</option>
              <option value="hi">हिन्दी</option>
              <option value="hinglish">HGL</option>
            </select>
          </div>

          <button onClick={toggleTheme} className="p-2 text-text-muted hover:text-text transition-colors">
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-text p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full glass backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col gap-6 animate-fade-in shadow-2xl">
          <nav className="flex flex-col gap-2">
            {navItems.map(item => (
              <button 
                key={item.id} 
                onClick={() => {
                  setActiveView(item.id);
                  setIsMenuOpen(false);
                }}
                className={`px-4 py-3 text-lg font-bold text-left rounded-xl ${activeView === item.id ? 'bg-primary/10 text-primary' : 'text-text-muted'}`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest px-4 mb-2">More Tools</p>
              <div className="grid grid-cols-2 gap-2">
                {moreTools.map(tool => (
                  <button 
                    key={tool.id} 
                    onClick={() => {
                      setActiveView(tool.id);
                      setIsMenuOpen(false);
                    }}
                    className={`px-4 py-2 text-xs font-bold text-left rounded-lg ${activeView === tool.id ? 'bg-primary/10 text-primary border border-primary/20' : 'text-text-muted bg-white/5'}`}
                  >
                    {tool.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
