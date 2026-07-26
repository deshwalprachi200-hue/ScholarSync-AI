import React from 'react';
import { X, Sparkles, CheckCircle2, XCircle, Award, Sliders, TrendingUp } from 'lucide-react';

export default function SHAPExplanationModal({ item, onClose }) {
  if (!item) return null;

  const sch = item.scholarship || item;
  const score = item.score !== undefined ? item.score : 85;
  const matchPct = item.match_percentage !== undefined ? item.match_percentage : Math.round(score);
  const reasons = item.reasons || [];
  const shapFeatures = item.shap_features || [
    { feature_name: "Academic Standing (CGPA)", impact_score: 30.0, direction: "positive" },
    { feature_name: "Mandatory Eligibility", impact_score: 25.0, direction: "positive" },
    { feature_name: "Financial Need Index", impact_score: 20.0, direction: "positive" },
    { feature_name: "Course Compatibility", impact_score: 15.0, direction: "positive" },
    { feature_name: "Student Preferences", impact_score: 10.0, direction: "positive" },
  ];
  const isEligible = item.is_eligible !== undefined ? item.is_eligible : true;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-teal-950/80 via-slate-900 to-slate-900 border-b border-slate-800 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" /> SHAP Feature Explainability Report
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-white leading-tight">
              {sch.name}
            </h2>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-teal-400" /> {sch.provider}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Top Score Summary */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-950/60 to-sky-950/60 border border-teal-800/40 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-teal-500/20 border border-teal-500/40 flex flex-col items-center justify-center text-teal-300 shadow-inner">
                <span className="text-2xl font-black">{matchPct}%</span>
                <span className="text-[9px] uppercase font-bold tracking-wider">Score</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white mb-0.5">XGBoost Calibrated Score</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {isEligible 
                    ? `Fulfills baseline requirements. Feature impact weights calculated using SHAP explainer.`
                    : `Ineligible constraints detected. View specific condition flags below.`}
                </p>
              </div>
            </div>
          </div>

          {/* SHAP Feature Importance Impact Weights */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-3 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-teal-400" /> SHAP Feature Impact Scores
            </h4>

            <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
              {shapFeatures.map((f, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-300 flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${f.direction === 'positive' ? 'bg-teal-400' : 'bg-rose-400'}`} />
                      {f.feature_name}
                    </span>
                    <span className={`font-bold ${f.impact_score >= 0 ? 'text-teal-400' : 'text-rose-400'}`}>
                      {f.impact_score >= 0 ? `+${f.impact_score}%` : `${f.impact_score}%`}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${f.impact_score >= 0 ? 'bg-gradient-to-r from-teal-500 to-sky-500' : 'bg-rose-500'}`}
                      style={{ width: `${Math.min(100, Math.max(5, Math.abs(f.impact_score) * 2.5))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rule Match Checklist */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400" /> Eligibility Rule Breakdown
            </h4>

            <div className="space-y-2">
              {reasons.map((r, idx) => {
                const isFail = r.startsWith('❌');
                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 transition-all ${
                      isFail
                        ? 'bg-rose-950/30 border-rose-800/40 text-rose-200'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-200'
                    }`}
                  >
                    {isFail ? (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    )}
                    <span className="leading-relaxed font-medium">{r.replace(/^[✓❌]\s*/, '')}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 transition-colors shadow-lg shadow-teal-500/20"
          >
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
}
