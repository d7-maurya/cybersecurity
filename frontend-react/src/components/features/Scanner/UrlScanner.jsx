import React, { useState } from 'react';
import { Link, Globe, Mic, AlertTriangle, ShieldCheck, ChevronRight } from 'lucide-react';
import Card from '../../shared/Card';
import Input from '../../shared/Input';
import Button from '../../shared/Button';
import { useScanner } from '../../../hooks/useScanner';
import { useVoiceInput } from '../../../hooks/useVoiceInput';

const UrlScanner = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const { scan, loading } = useScanner();
  const { isRecording, startRecording } = useVoiceInput((text) => setUrl(text));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await scan('URL', 'check-url', 'url', url);
    setResult(data);
  };

  const getScoreColor = (score) => {
    if (score < 40) return 'var(--success)';
    if (score < 70) return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--primary)', marginBottom: 6 }}>
          <Link size={24} />
          <h2 style={{ fontSize: 22, fontWeight: 800, textTransform: 'uppercase' }}>Phishing URL Scanner</h2>
        </div>
        <p style={{ color: 'var(--muted)' }}>Analyze links for potential phishing threats using AI-powered detection.</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Input 
            icon={Globe}
            placeholder="e.g., https://example.com/login"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            suffix={
              <button 
                type="button"
                onClick={startRecording}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: 2,
                  color: isRecording ? 'var(--danger)' : 'var(--muted)',
                  animation: isRecording ? 'spin 1s linear infinite' : 'none'
                }}
                title={isRecording ? "Listening... click to stop" : "Click to use voice input"}
              >
                <Mic size={18} />
              </button>
            }
          />
          <Button type="submit" disabled={loading}>
            {loading ? 'Scanning...' : 'Scan URL'}
          </Button>
        </form>
      </Card>

      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: 32 }}>
          <div className="spinner" style={{ width: 40, height: 40 }} />
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>Analyzing threat databases...</p>
        </div>
      )}

      {result && !loading && (
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {/* Score Card */}
          <div className="card" style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: 32, minWidth: 200, flex: '0 0 auto',
            borderTop: `3px solid ${getScoreColor(result.score)}`
          }}>
            <div className="score-ring" style={{ width: 130, height: 130, marginBottom: 16 }}>
              <svg width={130} height={130}>
                <circle cx={65} cy={65} r={52} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={8} />
                <circle
                  cx={65} cy={65} r={52} fill="none"
                  stroke={getScoreColor(result.score)} strokeWidth={8}
                  strokeDasharray={2 * Math.PI * 52}
                  strokeDashoffset={(2 * Math.PI * 52) - ((result.score / 100) * (2 * Math.PI * 52))}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 1s ease' }}
                />
              </svg>
              <div className="score-label">
                <span style={{ fontSize: 28, fontWeight: 800, color: getScoreColor(result.score) }}>{result.score}%</span>
                <span style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Risk</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, fontWeight: 800, color: getScoreColor(result.score) }}>
              {result.classification === 'Safe' ? <ShieldCheck size={22} /> : <AlertTriangle size={22} />}
              {result.classification}
            </div>
          </div>

          {/* Analysis Details */}
          <div style={{ flex: 1, minWidth: 300, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Card title="Threat Analysis Report" icon={ChevronRight}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                {result.explanations.map((ex, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--primary)', marginTop: 7, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, lineHeight: 1.6 }}>{ex}</span>
                  </div>
                ))}
              </div>
            </Card>

            {result.classification !== 'Safe' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                <div className="alert alert-warning">
                  <AlertTriangle size={16} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: 1 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--warning)', marginBottom: 2 }}>Action Guide</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>Do not enter any personal credentials. Close the tab immediately.</div>
                  </div>
                </div>
                <div className="alert alert-danger">
                  <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 1 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--danger)', marginBottom: 2 }}>Impact Simulation</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>If you entered info, attackers could steal your account within minutes.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UrlScanner;
