import React, { useState } from 'react';
import { Sparkles, Bookmark, Calendar, DollarSign, Award, CheckCircle2, ChevronRight, AlertCircle, Send, Star, ExternalLink } from 'lucide-react';
import { scholarshipAPI, feedbackAPI } from '../services/api';

export default function ScholarshipCard({ item, onExplain, isSavedInitial = false, isAppliedInitial = false }) {
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [isApplied, setIsApplied] = useState(isAppliedInitial);
  const [userRating, setUserRating] = useState(0);
  const [savingLoading, setSavingLoading] = useState(false);
  const [applyLoading, setApplyLoading] = useState(false);

  const sch = item.scholarship || item;
  const score = item.score !== undefined ? item.score : 85;
  const matchPct = item.match_percentage !== undefined ? item.match_percentage : Math.round(score);
  const reasons = item.reasons || [];
  const isEligible = item.is_eligible !== undefined ? item.is_eligible : true;

  const calculateDaysLeft = (deadlineStr) => {
    try {
      const deadline = new Date(deadlineStr);
      const today = new Date();
      const diffTime = deadline - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 ? diffDays : 0;
    } catch {
      return 30;
    }
  };

  const daysLeft = calculateDaysLeft(sch.deadline);

  const handleToggleSave = async () => {
    try {
      setSavingLoading(true);
      const res = await scholarshipAPI.toggleSave(sch.id);
      setIsSaved(res.data.saved);
      // Record feedback loop event
      await feedbackAPI.recordFeedback({ scholarship_id: sch.id, saved: res.data.saved });
    } catch (err) {
      console.error('Failed to save', err);
    } finally {
      setSavingLoading(false);
    }
  };

  const handleApply = async () => {
    try {
      setApplyLoading(true);
      await scholarshipAPI.apply(sch.id);
      setIsApplied(true);
      // Record feedback loop event
      await feedbackAPI.recordFeedback({ scholarship_id: sch.id, applied: true });
      if (sch.application_link) {
        window.open(sch.application_link, '_blank');
      }
    } catch (err) {
      console.error('Failed to apply', err);
    } finally {
      setApplyLoading(false);
    }
  };

  const handleRating = async (ratingVal) => {
    setUserRating(ratingVal);
    try {
      await feedbackAPI.recordFeedback({ scholarship_id: sch.id, rating: ratingVal });
    } catch (err) {
      console.error('Feedback rating failed', err);
    }
  };

  const getBadgeStyle = (pct) => {
    if (pct >= 90) return 'bg-teal-500/10 text-teal-400 border-teal-500/30 shadow-teal-500/10';
    if (pct >= 75) return 'bg-sky-500/10 text-sky-400 border-sky-500/30 shadow-sky-500/10';
    if (pct >= 60) return 'bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-amber-500/10';
    return 'bg-slate-800/60 text-slate-400 border-slate-700/50';
  };

  return (
    <div className={`glass-panel glass-panel-hover rounded-2xl p-6 relative flex flex-col justify-between transition-all ${
      !isEligible ? 'opacity-85 border-amber-900/30 bg-slate-900/40' : ''
    }`}>
      
      {/* Top Header */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-950/60 text-teal-300 border border-teal-800/40">
                {sch.category || 'Engineering'}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {sch.provider_type || 'Government'}
              </span>
              {!isEligible && (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-800/40 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-rose-400" /> Criteria Unmet
                </span>
              )}
            </div>

            <h3 className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors line-clamp-1">
              {sch.name}
            </h3>
            <p className="text-xs font-medium text-slate-400 flex items-center gap-1 mt-0.5">
              <Award className="w-3.5 h-3.5 text-teal-400" />
              {sch.provider}
            </p>
          </div>

          <div className={`flex flex-col items-center px-3 py-1.5 rounded-xl border shadow-lg ${getBadgeStyle(matchPct)}`}>
            <span className="text-lg font-black tracking-tight">{matchPct}%</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">Match</span>
          </div>
        </div>

        <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">
          {sch.description}
        </p>

        {/* Requirements grid */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800/60 text-xs">
            <DollarSign className="w-4 h-4 text-teal-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Grant Amount</div>
              <div className="font-bold text-teal-300">${sch.amount?.toLocaleString()}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800/60 text-xs">
            <Calendar className="w-4 h-4 text-sky-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Deadline</div>
              <div className="font-bold text-sky-300">{daysLeft} Days Left</div>
            </div>
          </div>
        </div>

        {/* Reason Snippet */}
        {reasons.length > 0 && (
          <div className="mb-4 p-2.5 rounded-xl bg-teal-950/30 border border-teal-800/30 text-xs">
            <div className="flex items-center gap-1.5 text-teal-300 font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" /> AI Eligibility Insight:
            </div>
            <p className="text-slate-300 text-[11px] line-clamp-1">
              {reasons[0].replace(/^[✓❌]\s*/, '')}
            </p>
          </div>
        )}

        {/* Interactive Feedback Rating (1-5 stars) */}
        <div className="mb-3 flex items-center justify-between text-[11px] text-slate-400 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800/60">
          <span>Rate Relevance:</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRating(star)}
                className={`p-0.5 transition-colors ${
                  star <= userRating ? 'text-amber-400 fill-amber-400' : 'text-slate-600 hover:text-amber-400'
                }`}
                title={`Rate ${star} star`}
              >
                <Star className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <button
          onClick={() => onExplain && onExplain(item)}
          className="text-xs text-teal-400 hover:text-teal-300 font-semibold flex items-center gap-1 hover:underline transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" /> Why recommended?
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleSave}
            disabled={savingLoading}
            className={`p-2 rounded-xl border transition-all ${
              isSaved
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
            }`}
            title={isSaved ? "Saved" : "Save Scholarship"}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>

          <button
            onClick={handleApply}
            disabled={applyLoading || isApplied}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md ${
              isApplied
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/50 cursor-default'
                : 'bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold shadow-teal-600/20 active:scale-95'
            }`}
          >
            {isApplied ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Applied
              </>
            ) : (
              <>
                <ExternalLink className="w-3.5 h-3.5" /> Apply Now
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
}
