import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Sparkles, Bookmark, Send, RefreshCw, AlertCircle, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScholarshipCard from '../components/ScholarshipCard';
import SHAPExplanationModal from '../components/SHAPExplanationModal';
import ChatbotWidget from '../components/ChatbotWidget';
import { useAuth } from '../context/AuthContext';
import { recommendationAPI, scholarshipAPI } from '../services/api';

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState('recommended');
  const [recommendations, setRecommendations] = useState([]);
  const [savedScholarships, setSavedScholarships] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItemForExplain, setSelectedItemForExplain] = useState(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [selectedProviderType, setSelectedProviderType] = useState('All');
  const [minAmountFilter, setMinAmountFilter] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const recRes = await recommendationAPI.getRecommendations();
      setRecommendations(recRes.data);

      const savedRes = await scholarshipAPI.getUserSaved();
      setSavedScholarships(savedRes.data);

      const appRes = await scholarshipAPI.getUserApplications();
      setApplications(appRes.data);
    } catch (err) {
      console.error('Error fetching dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredRecommendations = recommendations.filter((rec) => {
    const sch = rec.scholarship;
    const matchSearch = !searchTerm || 
      sch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sch.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sch.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchCategory = selectedCategory === 'All' || sch.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchCourse = selectedCourse === 'All' || sch.course?.toLowerCase().includes(selectedCourse.toLowerCase());
    const matchProvider = selectedProviderType === 'All' || sch.provider_type?.toLowerCase() === selectedProviderType.toLowerCase();
    const matchAmount = !minAmountFilter || sch.amount >= parseFloat(minAmountFilter);

    return matchSearch && matchCategory && matchCourse && matchProvider && matchAmount;
  });

  const isSavedItem = (schId) => savedScholarships.some((s) => s.scholarship_id === schId || s.scholarship?.id === schId);
  const isAppliedItem = (schId) => applications.some((a) => a.scholarship_id === schId || a.scholarship?.id === schId);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Profile Completion Callout */}
        <div className="mb-8 p-6 rounded-3xl glass-panel border border-teal-500/30 bg-gradient-to-r from-teal-950/60 via-slate-900 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> XGBoost Engine Active
              </span>
              <span className="text-xs text-slate-400">Welcome, {user?.full_name || 'Student'}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white">ScholarSync AI Recommendation Feed</h1>
            <p className="text-xs text-slate-300">
              Evaluated across 1,000+ scholarships using your CGPA ({profile?.cgpa || 8.5}), annual income (${profile?.annual_family_income || 4200}), and {profile?.branch || 'Engineering'} degree requirements.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Link
              to="/profile"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-teal-300 transition-colors flex items-center gap-1.5"
            >
              Update Profile Baseline
            </Link>
            <button
              onClick={fetchDashboardData}
              className="p-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 transition-colors shadow-lg shadow-teal-500/20"
              title="Refresh Recommendations"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6 flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('recommended')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'recommended'
                  ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              AI Recommendations ({recommendations.length})
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'saved'
                  ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Bookmark className="w-4 h-4 text-amber-300" />
              Saved Scholarships ({savedScholarships.length})
            </button>

            <button
              onClick={() => setActiveTab('applications')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'applications'
                  ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Send className="w-4 h-4 text-emerald-300" />
              My Applications ({applications.length})
            </button>
          </div>
        </div>

        {/* Filters Bar */}
        {activeTab === 'recommended' && (
          <div className="glass-panel p-4 rounded-2xl border border-slate-800/80 mb-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              
              <div className="relative sm:col-span-2">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search scholarship name or provider..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="All">All 9 Categories</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Medical">Medical</option>
                  <option value="Research">Research</option>
                  <option value="Women Empowerment">Women Empowerment</option>
                  <option value="Government">Government</option>
                  <option value="Private">Private</option>
                  <option value="International">International</option>
                  <option value="Sports">Sports</option>
                  <option value="Arts">Arts</option>
                </select>
              </div>

              <div>
                <select
                  value={selectedProviderType}
                  onChange={(e) => setSelectedProviderType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="All">All Providers</option>
                  <option value="Government">Government</option>
                  <option value="Private">Private / Corporate</option>
                </select>
              </div>

              <div>
                <input
                  type="number"
                  value={minAmountFilter}
                  onChange={(e) => setMinAmountFilter(e.target.value)}
                  placeholder="Min Grant ($)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>

            </div>
          </div>
        )}

        {/* Content Feeds */}
        {loading ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-slate-400">Running XGBoost ranking model & calculating SHAP features...</p>
          </div>
        ) : (
          <>
            {activeTab === 'recommended' && (
              <>
                {filteredRecommendations.length === 0 ? (
                  <div className="py-16 text-center glass-panel rounded-3xl p-8 border border-slate-800">
                    <AlertCircle className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-white mb-1">No Matching Scholarships Found</h3>
                    <p className="text-xs text-slate-400 mb-4">Try clearing filters or updating your profile requirements.</p>
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedCategory('All');
                        setSelectedProviderType('All');
                        setMinAmountFilter('');
                      }}
                      className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 text-xs font-bold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRecommendations.map((item, idx) => (
                      <ScholarshipCard
                        key={idx}
                        item={item}
                        onExplain={(selected) => setSelectedItemForExplain(selected)}
                        isSavedInitial={isSavedItem(item.scholarship.id)}
                        isAppliedInitial={isAppliedItem(item.scholarship.id)}
                      />
                    ))}
                  </div>
                )}
              </>
            )}

            {activeTab === 'saved' && (
              <>
                {savedScholarships.length === 0 ? (
                  <div className="py-16 text-center glass-panel rounded-3xl p-8 border border-slate-800">
                    <Bookmark className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-white mb-1">No Saved Scholarships Yet</h3>
                    <p className="text-xs text-slate-400">Click the bookmark icon on any scholarship card to save it here.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedScholarships.map((saved, idx) => (
                      <ScholarshipCard
                        key={idx}
                        item={{ scholarship: saved.scholarship, score: 92, match_percentage: 92, reasons: ["Saved in your bookmarks"] }}
                        onExplain={(selected) => setSelectedItemForExplain(selected)}
                        isSavedInitial={true}
                        isAppliedInitial={isAppliedItem(saved.scholarship.id)}
                      />
                    ))}
                  </div>
                )}
              </>
            )}

            {activeTab === 'applications' && (
              <>
                {applications.length === 0 ? (
                  <div className="py-16 text-center glass-panel rounded-3xl p-8 border border-slate-800">
                    <Send className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-white mb-1">No Submitted Applications</h3>
                    <p className="text-xs text-slate-400">Click "Apply Now" on eligible scholarship cards to track status here.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((app, idx) => (
                      <div key={idx} className="glass-panel p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-teal-400 px-2.5 py-0.5 rounded-full bg-teal-950/60 border border-teal-800/40">
                              Status: {app.status}
                            </span>
                            <span className="text-xs text-slate-500">Applied on {new Date(app.applied_at).toLocaleDateString()}</span>
                          </div>
                          <h3 className="text-base font-bold text-white">{app.scholarship?.name}</h3>
                          <p className="text-xs text-slate-400">{app.scholarship?.provider} • Grant: ${app.scholarship?.amount?.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}

      </main>

      {selectedItemForExplain && (
        <SHAPExplanationModal
          item={selectedItemForExplain}
          onClose={() => setSelectedItemForExplain(null)}
        />
      )}

      <ChatbotWidget />

      <Footer />
    </div>
  );
}
