import React, { useState, useEffect } from 'react';
import { Key, Lock, Eye, EyeOff, Wand2, Timer, Zap, ChevronRight } from 'lucide-react';
import Card from '../../shared/Card';
import Input from '../../shared/Input';
import Button from '../../shared/Button';
import { useScanner } from '../../../hooks/useScanner';

const PasswordAnalyzer = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState(null);
  const { scan, loading } = useScanner();

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (password) {
        const data = await scan('Password', 'check-password', 'password', password);
        setResult(data);
      } else {
        setResult(null);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [password]);

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let pwd = "";
    for (let i = 0; i < 16; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pwd);
  };

  const getStrengthColor = (strength) => {
    switch (strength) {
      case 'Strong': return 'text-success';
      case 'Medium': return 'text-warning';
      case 'Weak': return 'text-danger';
      default: return 'text-text-muted';
    }
  };

  return (
    <Card 
      title="Password Intelligence Analyzer" 
      icon={Key}
      description="Calculates entropy and estimates time-to-crack for elite security."
    >
      <div className="flex flex-col gap-4">
        <Input 
          type={showPassword ? 'text' : 'password'}
          icon={Lock}
          placeholder="Enter password to evaluate"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          suffix={
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-text-muted hover:text-text transition-colors p-1"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />

        <Button variant="secondary" onClick={generatePassword} className="w-full flex items-center justify-center gap-2">
          <Wand2 size={18} /> Generate Strong Password
        </Button>

        {result && (
          <div className="mt-6 flex flex-col gap-6 fade-in">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-sm font-bold font-mono">
                <span>STRENGTH: <span className={getStrengthColor(result.strength)}>{result.strength}</span></span>
                <span>{result.score}/100</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${result.score > 70 ? 'bg-success' : result.score > 40 ? 'bg-warning' : 'bg-danger'}`}
                  style={{ width: `${result.score}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-text-muted mt-1">
                <span className="flex items-center gap-1"><Timer size={12} /> Crack Time: {result.crack_time}</span>
                <span className="flex items-center gap-1"><Zap size={12} /> Entropy: {result.entropy} bits</span>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h4 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                <ChevronRight size={16} /> AI Security Advisor says:
              </h4>
              <ul className="text-sm text-text-muted list-disc pl-5 flex flex-col gap-1">
                {result.explanations.map((ex, idx) => (
                  <li key={idx}>{ex}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default PasswordAnalyzer;
