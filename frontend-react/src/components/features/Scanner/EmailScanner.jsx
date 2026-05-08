import React, { useState } from 'react';
import { Mail, Mic, AlertTriangle, ShieldCheck, ChevronRight } from 'lucide-react';
import Card from '../../shared/Card';
import Button from '../../shared/Button';
import { useScanner } from '../../../hooks/useScanner';
import { useVoiceInput } from '../../../hooks/useVoiceInput';

const EmailScanner = () => {
  const [emailText, setEmailText] = useState('');
  const [result, setResult] = useState(null);
  const { scan, loading } = useScanner();
  const { isRecording, startRecording } = useVoiceInput((text) => setEmailText(prev => prev + ' ' + text));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await scan('Email', 'check-email', 'email', emailText);
    setResult(data);
  };

  const getScoreColor = (score) => {
    if (score < 40) return 'text-success';
    if (score < 70) return 'text-warning';
    return 'text-danger';
  };

  return (
    <Card 
      title="Gmail & Email Analyzer" 
      icon={Mail}
      description="Detect phishing, social engineering, and malicious intent in your Gmail or other emails."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative">
          <textarea 
            className="w-full bg-surface-glass border border-border rounded-lg p-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-text placeholder:text-text-muted min-h-[150px]"
            placeholder="Paste the suspicious Gmail content or email text here..."
            value={emailText}
            onChange={(e) => setEmailText(e.target.value)}
            required
          />
        </div>
        <div className="flex gap-2">
          <Button 
            type="button" 
            variant="ghost" 
            onClick={startRecording}
            className={`flex items-center gap-2 ${isRecording ? 'text-danger border-danger animate-pulse' : ''}`}
          >
            <Mic size={18} /> {isRecording ? 'Listening...' : 'Voice Input'}
          </Button>
          <Button type="submit" disabled={loading} className="flex-1">
            {loading ? 'Analyzing...' : 'Analyze Gmail Content'}
          </Button>
        </div>
      </form>

      {loading && (
        <div className="mt-8 flex flex-col items-center gap-3 animate-pulse">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-text-muted">Analyzing linguistic patterns...</p>
        </div>
      )}

      {result && !loading && (
        <div className="mt-8 flex flex-col md:flex-row gap-8 items-center md:items-start fade-in">
          <div className="relative flex flex-col items-center">
            <svg viewBox="0 0 100 100" className="w-32 h-32 transform -rotate-90">
              <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-white/5" />
              <circle 
                cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="8" 
                strokeDasharray="283" 
                strokeDashoffset={283 - (283 * result.score) / 100}
                className={`${getScoreColor(result.score)} transition-all duration-1000`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl font-bold ${getScoreColor(result.score)}`}>{result.score}%</span>
              <span className="text-[10px] uppercase text-text-muted">Threat</span>
            </div>
          </div>

          <div className="flex-1">
            <h3 className={`text-xl font-bold uppercase mb-4 flex items-center gap-2 ${result.classification === 'Safe' ? 'text-success' : 'text-danger'}`}>
              {result.classification === 'Safe' ? <ShieldCheck /> : <AlertTriangle />}
              {result.classification}
            </h3>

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
        </div>
      )}
    </Card>
  );
};

export default EmailScanner;
