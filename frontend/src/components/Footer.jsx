import React from 'react';
import { Compass, ShieldCheck, Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center">
              <Compass className="w-5 h-5 text-slate-950" />
            </div>
            <span className="font-extrabold text-lg text-white">Scholar<span className="text-teal-400">Sync</span> AI</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            AI-driven scholarship matching platform uniting hard eligibility filtering, XGBoost model ranking, SHAP explainability, and feedback learning loops.
          </p>
          <div className="flex items-center gap-2 text-xs text-teal-300 bg-teal-950/60 border border-teal-800/40 px-3 py-1.5 rounded-lg w-fit">
            <ShieldCheck className="w-4 h-4 text-teal-400" /> 1,000+ Verified Scholarships DB
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#how-it-works" className="hover:text-teal-400 transition-colors">AI Pipeline Architecture</a></li>
            <li><a href="#process" className="hover:text-teal-400 transition-colors">SHAP Explainability</a></li>
            <li><a href="#feedback" className="hover:text-teal-400 transition-colors">Feedback Learning Loop</a></li>
            <li><a href="#faq" className="hover:text-teal-400 transition-colors">FAQ & Support</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Scholarship Categories</h4>
          <ul className="space-y-2 text-sm">
            <li><span className="text-slate-400">Engineering & Tech Grants</span></li>
            <li><span className="text-slate-400">Medical & Healthcare Aid</span></li>
            <li><span className="text-slate-400">Women Empowerment Grants</span></li>
            <li><span className="text-slate-400">International Fellowships</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">AI Ethics & Accuracy</h4>
          <p className="text-sm text-slate-400 mb-3">
            Transparent multi-factor vector scoring ensures zero bias recommendation rankings.
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-teal-400 bg-teal-950/60 border border-teal-800/40 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> Production AI SaaS Standard
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© 2026 ScholarSync AI Inc. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Built for <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> EdTech Production Standards
        </p>
      </div>
    </footer>
  );
}
