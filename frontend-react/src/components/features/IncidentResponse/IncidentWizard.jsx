import React, { useState } from 'react';
import { LifeBuoy, ShieldAlert, Lock, Smartphone, Key, Check, AlertTriangle, CreditCard } from 'lucide-react';
import Card from '../../shared/Card';
import Button from '../../shared/Button';

const IncidentWizard = () => {
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [checklist, setChecklist] = useState([]);

  const incidentTypes = [
    { 
      id: 'password', 
      label: 'Compromised Password', 
      icon: Lock, 
      description: 'Account recovery protocol',
      steps: [
        'Change password immediately using a unique phrase.',
        'Enable 2FA using an authenticator app.',
        'Check for unauthorized login activity in settings.',
        'Revoke access to suspicious third-party apps.'
      ]
    },
    { 
      id: 'payment', 
      label: 'Financial Fraud', 
      icon: CreditCard, 
      description: 'Fraud mitigation steps',
      steps: [
        'Contact your bank to freeze cards/accounts.',
        'Report the fraudulent transaction via official channels.',
        'Change your banking PIN and login password.',
        'Enable transaction alerts on your mobile device.'
      ]
    },
    { 
      id: 'device', 
      label: 'Device Hacked', 
      icon: Smartphone, 
      description: 'Device isolation & cleanup',
      steps: [
        'Disconnect the device from the internet.',
        'Run a full system scan with reputable antivirus.',
        'Backup critical data to an offline storage.',
        'Factory reset if persistent threats are found.'
      ]
    },
    { 
      id: 'phishing', 
      label: 'Phishing Victim', 
      icon: ShieldAlert, 
      description: 'Data exposure mitigation',
      steps: [
        'Close the phishing page immediately.',
        'Change credentials if they were entered.',
        'Report the URL to anti-phishing databases.',
        'Monitor identity for suspicious activity.'
      ]
    },
  ];

  const handleSelect = (inc) => {
    setSelectedIncident(inc);
    setChecklist(inc.steps.map(s => ({ text: s, completed: false })));
  };

  const toggleCheck = (index) => {
    setChecklist(prev => prev.map((item, i) => i === index ? { ...item, completed: !item.completed } : item));
  };

  const completedCount = checklist.filter(c => c.completed).length;
  const progress = selectedIncident ? Math.round((completedCount / selectedIncident.steps.length) * 100) : 0;

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <header>
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <LifeBuoy className="text-primary" /> Incident Response Protocol
        </h2>
        <p className="text-text-muted mt-2">Emergency guidance for active security breaches.</p>
      </header>

      {!selectedIncident ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {incidentTypes.map(type => (
            <div 
              key={type.id} 
              onClick={() => handleSelect(type)}
              className="glass-card p-6 cursor-pointer hover:border-primary/50 transition-all group"
            >
              <type.icon size={32} className="text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold">{type.label}</h3>
              <p className="text-sm text-text-muted">{type.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <selectedIncident.icon className="text-primary" />
                <h3 className="text-xl font-bold">{selectedIncident.label} Recovery</h3>
              </div>
              <Button variant="ghost" onClick={() => setSelectedIncident(null)}>Cancel</Button>
            </div>

            <div className="mb-8">
              <div className="flex justify-between text-xs font-bold uppercase text-text-muted mb-2">
                <span>Recovery Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-500" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-4">
              {checklist.map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => toggleCheck(i)}
                  className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition-all ${item.completed ? 'bg-success/10 border-success/20 opacity-60' : 'bg-white/5 border-white/5 hover:border-primary/30'}`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${item.completed ? 'bg-success border-success text-black' : 'border-white/20'}`}>
                    {item.completed && <Check size={14} strokeWidth={4} />}
                  </div>
                  <p className={`text-sm ${item.completed ? 'line-through' : ''}`}>{item.text}</p>
                </div>
              ))}
            </div>

            {progress === 100 && (
              <div className="mt-8 p-6 bg-success/20 border border-success/30 rounded-2xl text-center animate-bounce">
                <h4 className="text-lg font-bold text-success mb-1">Incident Mitigated!</h4>
                <p className="text-sm">Protocol completed successfully. Stay vigilant.</p>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};

export default IncidentWizard;
