import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart as PieIcon, Award, Sparkles, TrendingUp, Bookmark, Send, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { analyticsAPI } from '../services/api';

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await analyticsAPI.getAnalytics();
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch analytics', err);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#10b981', '#38bdf8', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4', '#6366f1', '#14b8a6', '#f43f5e'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1">
              <BarChart3 className="w-3.5 h-3.5" /> Recharts Analytics Engine
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Student Analytics Dashboard</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Visual breakdown of matched categories across 1,000+ scholarships, score distributions, and feedback metrics.
          </p>
        </div>

        {loading ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-slate-400">Loading platform metrics...</p>
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Profile Strength</div>
                  <div className="text-3xl font-black text-white">{data?.profile_completeness || 90}%</div>
                  <div className="text-[11px] text-teal-400 mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> Calibrated XGBoost baseline
                  </div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                  <Sparkles className="w-6 h-6" />
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Scholarships DB</div>
                  <div className="text-3xl font-black text-white">{data?.matched_count || 1020}</div>
                  <div className="text-[11px] text-sky-400 mt-1">Evaluated across 9 categories</div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-sky-600/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
                  <Award className="w-6 h-6" />
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Saved Bookmarks</div>
                  <div className="text-3xl font-black text-white">{data?.saved_count || 0}</div>
                  <div className="text-[11px] text-amber-400 mt-1">Shortlisted grants</div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Bookmark className="w-6 h-6" />
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Feedback Events</div>
                  <div className="text-3xl font-black text-white">{data?.feedback_interactions || 0}</div>
                  <div className="text-[11px] text-emerald-400 mt-1">Interactions trained</div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Activity className="w-6 h-6" />
                </div>
              </div>

            </div>

            {/* Recharts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Chart 1: Score Distribution Bar Chart */}
              <div className="glass-panel p-6 rounded-3xl border border-slate-800">
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-teal-400" />
                  XGBoost Match Score Tiers
                </h3>
                <p className="text-xs text-slate-400 mb-6">Distribution of scholarships grouped by match score confidence.</p>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data?.score_distribution || []}>
                      <XAxis dataKey="range" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                      <Bar dataKey="count" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Category Breakdown Pie Chart */}
              <div className="glass-panel p-6 rounded-3xl border border-slate-800">
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <PieIcon className="w-5 h-5 text-sky-400" />
                  Category Breakdown (1,000+ Grants)
                </h3>
                <p className="text-xs text-slate-400 mb-6">Distribution of scholarships across Engineering, Medical, Research, etc.</p>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data?.category_distribution || []}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="count"
                        nameKey="category"
                        label={({ category, percent }) => `${category} (${(percent * 100).toFixed(0)}%)`}
                      >
                        {(data?.category_distribution || []).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
