import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, BookOpen, DollarSign, Sliders, Save, Sparkles, CheckCircle2, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../services/api';

export default function ProfilePage() {
  const { profile, setProfile } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    age: 21,
    gender: 'Female',
    state: 'National',
    category: 'OBC',
    nationality: 'Indian',
    degree: 'B.Tech',
    course: 'Engineering',
    branch: 'Computer Science & AI',
    college: 'National Institute of Technology',
    cgpa: 8.5,
    percentage_12th: 92.0,
    skills: 'Python, Machine Learning, Data Structures, Web Engineering',
    achievements: 'Hackathon Winner 2025, IEEE NLP Research Paper',
    annual_family_income: 4200.0,
    economic_category: 'Low Income',
    scholarship_type: 'Merit-cum-Need',
    preferred_amount_min: 500.0,
    preferred_amount_max: 15000.0,
    provider_preference: 'All',
    preferred_location: 'All'
  });

  useEffect(() => {
    if (profile) {
      setFormData((prev) => ({
        ...prev,
        ...profile
      }));
    }
  }, [profile]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? (value ? parseFloat(value) : 0) : value
    }));
  };

  const calculateCompleteness = () => {
    const keys = Object.keys(formData);
    const filled = keys.filter((k) => formData[k] !== '' && formData[k] !== 0 && formData[k] !== null);
    return Math.round((filled.length / keys.length) * 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');

    try {
      const res = await profileAPI.updateProfile(formData);
      setProfile(res.data);
      setSuccessMsg('Student profile updated successfully! XGBoost baseline refreshed.');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      console.error('Failed to update profile', err);
    } finally {
      setLoading(false);
    }
  };

  const completeness = calculateCompleteness();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Header Banner */}
        <div className="mb-8 p-6 rounded-3xl glass-panel border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> XGBoost Ranking Model Baseline
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Student Profile Wizard</h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Maintain academic, financial, and personal details to maximize recommendation accuracy across 1,000+ grants.
            </p>
          </div>

          <div className="w-full md:w-auto p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4 min-w-[240px]">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-teal-400 transition-all duration-700"
                  strokeDasharray={`${completeness}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-xs font-bold text-white">{completeness}%</span>
            </div>
            <div>
              <div className="text-xs font-bold text-white">Profile Score</div>
              <div className="text-[11px] text-slate-400">
                {completeness >= 80 ? 'Optimal for matching' : 'Add details to improve'}
              </div>
            </div>
          </div>
        </div>

        {successMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          
          <div className="flex border-b border-slate-800 bg-slate-900/60 overflow-x-auto">
            {[
              { id: 'personal', label: 'Personal Details', icon: User },
              { id: 'academic', label: 'Academic Standing', icon: BookOpen },
              { id: 'financial', label: 'Financial Background', icon: DollarSign },
              { id: 'preferences', label: 'Preferences', icon: Sliders },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap border-b-2 ${
                    activeTab === tab.id
                      ? 'border-teal-400 text-teal-400 bg-teal-950/20'
                      : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            
            {activeTab === 'personal' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age || ''}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender || 'Female'}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other / Neutral</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">State of Domicile</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state || ''}
                    onChange={handleChange}
                    placeholder="e.g. Maharashtra, National, Delhi NCR"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Social Category</label>
                  <select
                    name="category"
                    value={formData.category || 'OBC'}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  >
                    <option value="General">General</option>
                    <option value="OBC">OBC (Other Backward Class)</option>
                    <option value="SC">SC (Scheduled Caste)</option>
                    <option value="ST">ST (Scheduled Tribe)</option>
                    <option value="EWS">EWS (Economically Weaker Section)</option>
                    <option value="Minority">Minority Community</option>
                    <option value="Women Empowerment">Women Empowerment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Nationality</label>
                  <input
                    type="text"
                    name="nationality"
                    value={formData.nationality || 'Indian'}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>
              </div>
            )}

            {activeTab === 'academic' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Degree Level</label>
                  <select
                    name="degree"
                    value={formData.degree || 'B.Tech'}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  >
                    <option value="B.Tech">B.Tech / B.E.</option>
                    <option value="B.Sc">B.Sc</option>
                    <option value="M.Tech">M.Tech / M.E.</option>
                    <option value="MBBS">MBBS / Medical</option>
                    <option value="Ph.D">Ph.D / Research</option>
                    <option value="High School">High School (12th)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Course Domain</label>
                  <select
                    name="course"
                    value={formData.course || 'Engineering'}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Medical">Medical</option>
                    <option value="Research">Research</option>
                    <option value="Arts">Arts & Fine Arts</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Branch / Major</label>
                  <input
                    type="text"
                    name="branch"
                    value={formData.branch || ''}
                    onChange={handleChange}
                    placeholder="e.g. Computer Science, AI & ML, Mechanical"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">College / University</label>
                  <input
                    type="text"
                    name="college"
                    value={formData.college || ''}
                    onChange={handleChange}
                    placeholder="e.g. National Institute of Technology"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Current CGPA (Scale 0-10)</label>
                  <input
                    type="number"
                    step="0.1"
                    name="cgpa"
                    value={formData.cgpa || 0}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">12th Standard Aggregate %</label>
                  <input
                    type="number"
                    step="0.1"
                    name="percentage_12th"
                    value={formData.percentage_12th || 0}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Key Skills & Projects</label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills || ''}
                    onChange={handleChange}
                    placeholder="Python, Machine Learning, Web Engineering (comma-separated)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Achievements & Publications</label>
                  <textarea
                    rows={3}
                    name="achievements"
                    value={formData.achievements || ''}
                    onChange={handleChange}
                    placeholder="Hackathon winner, Research paper in IEEE NLP..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:border-teal-500"
                  />
                </div>
              </div>
            )}

            {activeTab === 'financial' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Annual Family Income ($ USD / Equivalent)</label>
                  <input
                    type="number"
                    name="annual_family_income"
                    value={formData.annual_family_income || 0}
                    onChange={handleChange}
                    placeholder="e.g. 4200"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Economic Category</label>
                  <select
                    name="economic_category"
                    value={formData.economic_category || 'Low Income'}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  >
                    <option value="Low Income">Low Income (&lt; $5,000)</option>
                    <option value="EWS">EWS Economically Weaker Section</option>
                    <option value="Middle Income">Middle Income ($5,000 - $12,000)</option>
                    <option value="High Income">High Income (&gt; $12,000)</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Scholarship Type Preference</label>
                  <select
                    name="scholarship_type"
                    value={formData.scholarship_type || 'Merit-cum-Need'}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  >
                    <option value="Merit-cum-Need">Merit-cum-Need</option>
                    <option value="Merit-Based">Merit-Based Only</option>
                    <option value="Need-Based">Need-Based Only</option>
                    <option value="Research Fellowship">Research / PhD Fellowships</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Provider Preference</label>
                  <select
                    name="provider_preference"
                    value={formData.provider_preference || 'All'}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  >
                    <option value="All">All Providers (Government + Private)</option>
                    <option value="Government">Government Schemes Only</option>
                    <option value="Private">Private Corporate Foundations Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Min Grant Target ($)</label>
                  <input
                    type="number"
                    name="preferred_amount_min"
                    value={formData.preferred_amount_min || 0}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Max Grant Target ($)</label>
                  <input
                    type="number"
                    name="preferred_amount_max"
                    value={formData.preferred_amount_max || 50000}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-teal-500"
                  />
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-slate-800 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-5 py-2.5 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
              >
                Go to Dashboard
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-teal-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {loading ? 'Saving Profile...' : 'Save & Calibrate XGBoost Engine'}
              </button>
            </div>

          </form>
        </div>

      </main>

      <Footer />
    </div>
  );
}
