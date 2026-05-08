import React, { useState, useEffect } from 'react';
import {
  Gamepad2, CheckCircle, XCircle, Info, Timer,
  ShieldAlert, Zap, TrendingDown, TrendingUp,
  Globe, Activity
} from 'lucide-react';
import Card from '../../shared/Card';
import Button from '../../shared/Button';
import { useAppContext } from '../../../context/AppContext';

const scenarios = [
  {
    title: "Urgent Bank Alert",
    content: "From: security@bank-verify-alert.com\nSubject: URGENT: Account Suspended\n\nDear User, we detected suspicious activity. Click here to verify: http://192.168.1.5/login",
    correct: "report",
    explanation: "This uses an urgent tone, a suspicious domain, and an IP address link. Reporting was the right choice!"
  },
  {
    title: "CEO Wire Transfer (Whaling)",
    content: "From: ceo.office@company-exec.net\nSubject: Urgent Payment Request\n\nI'm in a meeting and need this invoice paid immediately to a new vendor. Please process $50,000 to this account: [Wire Details]. Don't call me, just get it done.",
    correct: "ignore",
    explanation: "This is a 'Whaling' attack. The domain is slightly different from your company's, and the request to 'not call' is a huge red flag."
  },
  {
    title: "Missed Delivery (Smishing)",
    content: "[SMS Message]\nUPS: We tried to deliver your package but couldn't. Action required to avoid return to sender: https://ups-tracking-portal.com/update-info",
    correct: "report",
    explanation: "Smishing! Official delivery companies rarely send tracking links via SMS from suspicious domains. Always check the official app."
  },
  {
    title: "Tech Support Pop-up",
    content: "[Browser Alert]\n*** WINDOWS DEFENDER ALERT ***\nYour PC is infected with 5 viruses. Your data is at risk. Call +1-888-SCAN-HELP to speak with a technician immediately.",
    correct: "ignore",
    explanation: "Real tech support (Microsoft/Apple) will NEVER show a phone number in a browser alert or ask you to call them."
  },
  {
    title: "MFA Push Fatigue",
    content: "[Mobile Notification]\nMicrosoft Authenticator: Approve login for user@company.com?\nLocation: Unknown (Moscow, RU)",
    correct: "report",
    explanation: "If you didn't just try to log in, this is a Push Fatigue attack. REPORT the request to alert security."
  },
  {
    title: "QR Code Prize",
    content: "[Poster in Coffee Shop]\nScan this QR code to get a FREE Latte! Just login with your Facebook to claim your coupon.",
    correct: "ignore",
    explanation: "QR Phishing (Quishing). Malicious QR codes can lead to credential harvesting sites. Never login on a site linked from a random QR code."
  },
  {
    title: "Critical Software Update",
    content: "From: system.updates@windows-internal.com\nSubject: Mandatory Security Patch\n\nPlease download and run the attached 'security_patch_v2.exe' to prevent your system from being exploited.",
    correct: "report",
    explanation: "Major OS updates come through System Settings, never via email attachments (especially .exe files)."
  },
  {
    title: "Social Media Drama",
    content: "[Facebook DM from Friend]\nOMG! I can't believe you're in this video! Everyone is talking about it: http://vid-leak.com/u/7721",
    correct: "ignore",
    explanation: "This is a viral phishing script. Clicking the link often compromises your own social account to spread the message further."
  },
  {
    title: "Public Charging (Juice Jacking)",
    content: "[At the Airport]\nYou're at 5% battery. A public USB charging station is available with free cables already plugged in. Do you use it to charge your phone?",
    correct: "ignore",
    explanation: "Juice Jacking! Malicious charging stations can steal data or install malware via the USB data pins. Use your own power brick and a wall outlet instead."
  },
  {
    title: "Ransomware Warning",
    content: "[Desktop Background Changed]\nALL YOUR FILES HAVE BEEN ENCRYPTED! You have 48 hours to pay 0.5 BTC to get the decryption key. Do not restart your PC or files will be lost.",
    correct: "report",
    explanation: "This is Ransomware. Disconnect from the network immediately and report to IT/Authorities. Paying rarely works and encourages more attacks."
  },
  {
    title: "Shoulder Surfing",
    content: "[In a Crowded Cafe]\nYou are logging into your bank account. You notice someone in the reflection of your screen standing closely behind you and looking at your hands. What do you do?",
    correct: "ignore",
    explanation: "Shoulder Surfing. Always be aware of your surroundings. Stop entering sensitive info, move to a safer spot, or use a privacy screen filter."
  }
];

const SimulationLab = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [streak, setStreak] = useState(0);
  const [autoTimer, setAutoTimer] = useState(null);
  const { addXp, xp } = useAppContext();

  const handleAction = (action) => {
    if (feedback) return;

    const s = scenarios[currentIdx];
    const isCorrect = action === s.correct;
    
    setFeedback({
      isCorrect,
      status: isCorrect ? "SUCCESS! +50 XP" : "COMPROMISED! -25 XP",
      explanation: s.explanation
    });

    if (isCorrect) {
      addXp(50, 'Scam Hunter');
      setStreak(prev => prev + 1);
    } else {
      addXp(-25);
      setStreak(0);
    }

    const timer = setTimeout(() => {
      nextScenario();
    }, 5000);
    setAutoTimer(timer);
  };

  const nextScenario = () => {
    if (autoTimer) clearTimeout(autoTimer);
    setCurrentIdx((prev) => (prev + 1) % scenarios.length);
    setFeedback(null);
    setAutoTimer(null);
  };

  useEffect(() => {
    return () => {
      if (autoTimer) clearTimeout(autoTimer);
    };
  }, [autoTimer]);

  const current = scenarios[currentIdx];

  return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--primary)', marginBottom: 6 }}>
            <Gamepad2 size={24} />
            <h2 style={{ fontSize: 22, fontWeight: 800, textTransform: 'uppercase' }}>Simulation Lab</h2>
          </div>
          <p style={{ color: 'var(--muted)', fontWeight: 500 }}>Test your reflexes against real-world social engineering.</p>
        </div>
        
        <div style={{ display: 'flex', gap: 12 }}>
          <div className="card" style={{ padding: '10px 18px', textAlign: 'center' }}>
             <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase' }}>Streak</div>
             <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)', fontFamily: "'JetBrains Mono', monospace" }}>{streak}</div>
          </div>
          <div className="card" style={{ padding: '10px 18px', textAlign: 'center', borderColor: 'rgba(59,130,246,0.3)' }}>
             <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase' }}>Total XP</div>
             <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{xp}</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        {/* Left: Scenario */}
        <div style={{ flex: '2 1 420px' }}>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Scenario Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(59,130,246,0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 15, fontWeight: 700 }}>{current.title}</h3>
                    <p style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Scenario {currentIdx + 1} of {scenarios.length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Scenario Content */}
              <div className="scenario-box">
                {current.content}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                <Button 
                  variant="danger" 
                  onClick={() => handleAction('click')} 
                  disabled={!!feedback}
                  style={{ padding: '14px 8px', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.04em' }}
                >
                  <TrendingDown size={16} /> Click Link
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={() => handleAction('ignore')} 
                  disabled={!!feedback}
                  style={{ padding: '14px 8px', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.04em' }}
                >
                  <Info size={16} /> Ignore
                </Button>
                <Button 
                  variant="success" 
                  onClick={() => handleAction('report')} 
                  disabled={!!feedback}
                  style={{ padding: '14px 8px', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.04em' }}
                >
                  <ShieldAlert size={16} /> Report
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right: Intel / Feedback */}
        <div style={{ flex: '1 1 280px' }}>
          {!feedback ? (
            <Card title="Intelligence Briefing">
               <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 12 }}>
                  <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.6 }}>
                    Analyzing communication patterns is key to survival. Look for:
                  </p>
                  {[
                    { Icon: Timer,    text: "Artificial urgency or threats" },
                    { Icon: Globe,    text: "Slightly altered domain names" },
                    { Icon: Activity, text: "Requests for sensitive data" }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ padding: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 8, color: 'var(--primary)', display: 'flex' }}>
                        <item.Icon size={16} />
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{item.text}</span>
                    </div>
                  ))}
                  <div style={{ paddingTop: 16, borderTop: '1px solid var(--border)', marginTop: 8 }}>
                    <p style={{ fontSize: 10, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 6 }}>XP Potential</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--success)', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                       <TrendingUp size={16} /> +50 XP (Perfect Action)
                    </div>
                  </div>
               </div>
            </Card>
          ) : (
            <div 
              className="card page" 
              style={{ 
                border: `1px solid ${feedback.isCorrect ? 'var(--success)' : 'var(--danger)'}`,
                background: feedback.isCorrect ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}
            >
               <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                    <div style={{ 
                      width: 52, height: 52, borderRadius: 14, 
                      background: feedback.isCorrect ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)', 
                      color: feedback.isCorrect ? 'var(--success)' : 'var(--danger)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center' 
                    }}>
                      {feedback.isCorrect ? <CheckCircle size={28} /> : <XCircle size={28} />}
                    </div>
                    <div>
                      <h4 style={{ fontSize: 18, fontWeight: 800, color: feedback.isCorrect ? 'var(--success)' : 'var(--danger)', textTransform: 'uppercase' }}>
                        {feedback.isCorrect ? 'Neutralized' : 'Breached'}
                      </h4>
                      <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase' }}>
                        {feedback.status}
                      </p>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, lineHeight: 1.7, fontStyle: 'italic' }}>
                    "{feedback.explanation}"
                  </p>
               </div>

               <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ height: 5, width: '100%', background: 'rgba(255,255,255,0.08)', borderRadius: 10, overflow: 'hidden' }}>
                    <div className="timer-bar" style={{ height: '100%', background: feedback.isCorrect ? 'var(--success)' : 'var(--danger)' }}></div>
                  </div>
                  <p style={{ fontSize: 10, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', textAlign: 'center' }}>
                    Next scenario loading...
                  </p>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SimulationLab;
