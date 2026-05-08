import React from 'react';
import { ShieldCheck, Smartphone, Key, AlertTriangle, CheckCircle2 } from 'lucide-react';
import Card from '../../shared/Card';
import Button from '../../shared/Button';

const AuthAdvisor = () => {
  const recommendations = [
    {
      title: "Use Authenticator Apps",
      desc: "Move away from SMS 2FA. Use apps like Google Authenticator or Authy for better security against SIM swapping.",
      icon: Smartphone,
      priority: "High"
    },
    {
      title: "Store Backup Codes",
      desc: "Always save your one-time backup codes in a safe, offline location in case you lose your device.",
      icon: Key,
      priority: "Critical"
    },
    {
      title: "Security Keys (U2F)",
      desc: "For maximum security, use hardware keys like Yubico for sensitive accounts like email and banking.",
      icon: ShieldCheck,
      priority: "Medium"
    }
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <header>
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <ShieldCheck className="text-primary" /> 2FA & Auth Advisor
        </h2>
        <p className="text-text-muted mt-2">Personalized recommendations to upgrade your account security through advanced authentication.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((rec, i) => (
          <div key={i} className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
              <rec.icon size={80} />
            </div>
            <div className={`w-fit px-2 py-0.5 rounded text-[10px] font-bold ${rec.priority === 'Critical' ? 'bg-danger/20 text-danger' : 'bg-primary/20 text-primary'}`}>
              {rec.priority} PRIORITY
            </div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <rec.icon size={20} className="text-primary" /> {rec.title}
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              {rec.desc}
            </p>
            <Button variant="outline" className="mt-auto text-xs py-2">Setup Guide</Button>
          </div>
        ))}
      </div>

      <Card title="Your Security Checklist">
        <div className="space-y-4 mt-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
            <CheckCircle2 size={24} className="text-success" />
            <div>
              <p className="text-sm font-bold">Strong Password Patterns</p>
              <p className="text-xs text-text-muted">You are currently using high-entropy passwords.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-danger/5 border border-danger/10">
            <AlertTriangle size={24} className="text-danger" />
            <div>
              <p className="text-sm font-bold text-danger">Missing 2FA on Primary Email</p>
              <p className="text-xs text-text-muted">Your email is the gateway to all accounts. Secure it now.</p>
            </div>
            <Button variant="danger" className="ml-auto text-xs py-1">Fix Now</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AuthAdvisor;
