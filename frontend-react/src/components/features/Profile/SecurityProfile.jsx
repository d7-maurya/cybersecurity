import React from 'react';
import { ShieldCheck, Download, Award, Target, FileText } from 'lucide-react';
import Card from '../../shared/Card';
import Button from '../../shared/Button';
import { useAppContext } from '../../../context/AppContext';
import { jsPDF } from 'jspdf';

const SecurityProfile = () => {
  const { xp, achievements, history, addXp } = useAppContext();

  const generateReport = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.setTextColor(59, 130, 246);
    doc.text("CyberGuard Security Report", 20, 20);
    
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text(`Report Date: ${new Date().toLocaleDateString()}`, 20, 30);
    doc.text(`Total XP: ${xp}`, 20, 40);
    
    const avgScore = history.length > 0 
      ? Math.round(history.reduce((acc, curr) => acc + (100 - (curr.score || 0)), 0) / history.length)
      : 0;
    doc.text(`Estimated Security Score: ${avgScore}/100`, 20, 50);

    doc.setFontSize(16);
    doc.text("Recent Activity Log:", 20, 70);
    
    doc.setFontSize(10);
    let y = 80;
    history.forEach((item, i) => {
      if (y > 270) { doc.addPage(); y = 20; }
      doc.text(`${i+1}. [${item.type}] ${item.value.substring(0, 50)} - ${item.classification}`, 20, y);
      y += 10;
    });

    doc.save("CyberGuard_Security_Report.pdf");
    addXp(30, 'Report Master');
  };

  const avgScore = history.length > 0 
    ? Math.round(history.reduce((acc, curr) => acc + (100 - (curr.score || 0)), 0) / history.length)
    : 0;

  return (
    <Card 
      title="Personal Security Profile" 
      icon={ShieldCheck}
      description="Your progress, achievements, and security health report."
    >
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-surface border border-border rounded-xl text-center flex flex-col items-center justify-center gap-2 shadow-inner">
            <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest flex items-center gap-2">
              <Target size={14} className="text-primary" /> Overall Security Score
            </h4>
            <div className="text-6xl font-black text-success font-mono drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              {avgScore}
            </div>
            <p className="text-xs text-text-muted">Based on your recent scanning habits.</p>
          </div>

          <div className="p-6 bg-surface border border-border rounded-xl flex flex-col gap-4 shadow-inner">
            <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest flex items-center gap-2">
              <Award size={14} className="text-warning" /> Achievements
            </h4>
            <div className="flex flex-wrap gap-2">
              {achievements.length === 0 ? (
                <p className="text-xs text-text-muted italic">Complete scans and training to earn badges!</p>
              ) : (
                achievements.map(ach => (
                  <span key={ach} className="px-3 py-1 bg-warning/10 border border-warning/20 rounded-full text-[10px] font-bold text-warning flex items-center gap-1">
                    <Award size={10} /> {ach}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <FileText size={24} />
              </div>
              <div>
                <h4 className="font-bold">Weekly Digital Hygiene Report</h4>
                <p className="text-sm text-text-muted">Get a detailed PDF analysis of your security posture.</p>
              </div>
            </div>
            <Button onClick={generateReport} className="w-full md:w-auto flex items-center justify-center gap-2">
              <Download size={18} /> Download Report
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SecurityProfile;
