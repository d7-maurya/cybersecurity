import React, { useEffect } from 'react';
import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [lang, setLang] = useState('en');
  const [mode, setMode] = useState('normal');
  const [xp, setXp] = useState(parseInt(localStorage.getItem('cyberXP')) || 0);
  const [history, setHistory] = useState(JSON.parse(localStorage.getItem('cyberHistory')) || []);
  const [achievements, setAchievements] = useState(JSON.parse(localStorage.getItem('cyberAchievements')) || []);
  const [activeView, setActiveView] = useState('dashboard');
  const [alerts, setAlerts] = useState([]);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [behavioralRisk, setBehavioralRisk] = useState('Low');

  // ── Theme → apply as body class ──────────────
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // ── Online / Offline ──────────────────────────
  useEffect(() => {
    const handleOnline  = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online',  handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online',  handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // ── Behavioral Risk ───────────────────────────
  useEffect(() => {
    const risky = history.filter(h => h.classification === 'Risk').length;
    if (risky > 5)      setBehavioralRisk('High');
    else if (risky > 2) setBehavioralRisk('Medium');
    else                setBehavioralRisk('Low');
  }, [history]);

  // ── Persist ───────────────────────────────────
  useEffect(() => { localStorage.setItem('cyberXP', xp); }, [xp]);
  useEffect(() => { localStorage.setItem('cyberHistory', JSON.stringify(history)); }, [history]);
  useEffect(() => { localStorage.setItem('cyberAchievements', JSON.stringify(achievements)); }, [achievements]);

  // ── Alerts ────────────────────────────────────
  const addAlert = (alert) => {
    const id = Date.now();
    setAlerts(prev => [...prev, { ...alert, id }]);
    if (voiceEnabled) speak(alert.message);
    setTimeout(() => setAlerts(prev => prev.filter(a => a.id !== id)), 5000);
  };

  const speak = (text) => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  // ── XP & History ─────────────────────────────
  const addXp = (amount, achievement = null) => {
    setXp(prev => prev + amount);
    if (achievement && !achievements.includes(achievement)) {
      setAchievements(prev => [...prev, achievement]);
    }
    if (amount < 0) {
      addAlert({ type: 'error', message: `Risk detected! XP lost: ${Math.abs(amount)}` });
    }
  };

  const addHistory = (item) => {
    setHistory(prev => [{ ...item, id: Date.now() }, ...prev].slice(0, 20));
  };

  const clearHistory = () => setHistory([]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleVoice = () => setVoiceEnabled(v => !v);

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      lang, setLang,
      mode, setMode,
      xp, addXp,
      history, addHistory, clearHistory,
      achievements,
      activeView, setActiveView,
      alerts, addAlert,
      voiceEnabled, toggleVoice,
      isOffline,
      behavioralRisk,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
