import React, { useState, useEffect } from 'react';
import { Shield, Plus, Trash2, Edit3, Users, Award, FileText, CheckCircle2, AlertCircle, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { adminAPI, scholarshipAPI } from '../services/api';

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    provider: '',
    description: '',
    amount: 2500,
    category: 'Engineering',
    course: 'Engineering & Technology',
    degree: 'B.Tech',
    eligibility_rules: '',
    income_limit: 5000,
    cgpa_requirement: 7.0,
    gender_requirement: 'Any',
    state_requirement: 'National',
    deadline: '2026-12-31',
    scholarship_type: 'Merit-cum-Need',
    provider_type: 'Government',
    application_link: 'https://scholarships.gov.in'
  });

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const statsRes = await adminAPI.getAnalytics();
      setStats(statsRes.data);

      const schRes = await scholarshipAPI.getAll({ limit: 100 });
      setScholarships(schRes.data);
    } catch (err) {
      console.error('Error loading admin data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await adminAPI.updateScholarship(editingId, formData);
      } else {
        await adminAPI.createScholarship(formData);
      }
      setShowModal(false);
      setEditingId(null);
      fetchAdminData();
    } catch (err) {
      console.error('Failed to save scholarship', err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Deactivate this scholarship from database?')) return;
    try {
      await adminAPI.deleteScholarship(id);
      fetchAdminData();
    } catch (err) {
      console.error('Failed to delete scholarship', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                <Shield className="w-3 h-3 text-purple-400" /> Platform Admin Portal
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-white">ScholarSync AI Management Suite</h1>
          </div>

          <button
            onClick={() => {
              setEditingId(null);
              setFormData({
                name: '',
                provider: '',
                description: '',
                amount: 2500,
                category: 'Engineering',
                course: 'Engineering & Technology',
                degree: 'B.Tech',
                eligibility_rules: '',
                income_limit: 5000,
                cgpa_requirement: 7.0,
                gender_requirement: 'Any',
                state_requirement: 'National',
                deadline: '2026-12-31',
                scholarship_type: 'Merit-cum-Need',
                provider_type: 'Government',
                application_link: 'https://scholarships.gov.in'
              });
              setShowModal(true);
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-600/20 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Scholarship Entry
          </button>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-panel p-5 rounded-2xl border border-slate-800">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Registered Users</div>
              <div className="text-2xl font-black text-white">{stats.total_users}</div>
              <div className="text-[11px] text-teal-400 font-semibold mt-1">{stats.user_growth_rate}</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-slate-800">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Active DB Grants</div>
              <div className="text-2xl font-black text-teal-400">{stats.active_scholarships} / {stats.total_scholarships}</div>
              <div className="text-[11px] text-slate-400 mt-1">9 Categories</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-slate-800">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Click-Through Rate</div>
              <div className="text-2xl font-black text-sky-400">{stats.click_through_rate}</div>
              <div className="text-[11px] text-slate-400 mt-1">{stats.total_clicks} Total clicks</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-slate-800">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Avg Recommendation Score</div>
              <div className="text-2xl font-black text-purple-400">{stats.average_recommendation_score}%</div>
              <div className="text-[11px] text-slate-400 mt-1">XGBoost calibrated</div>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Active Scholarship Catalog (Sample 100 of {stats?.total_scholarships || 1020})</h3>
          </div>

          {loading ? (
            <div className="p-12 text-center text-xs text-slate-400">Loading catalog...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/80 text-slate-400 uppercase font-semibold border-b border-slate-800">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Provider</th>
                    <th className="p-4">Grant ($)</th>
                    <th className="p-4">Min CGPA</th>
                    <th className="p-4">Deadline</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {scholarships.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="p-4 font-bold text-white max-w-xs truncate">{s.name}</td>
                      <td className="p-4 text-teal-400 font-semibold">{s.category}</td>
                      <td className="p-4 text-slate-300">{s.provider}</td>
                      <td className="p-4 text-emerald-400 font-bold">${s.amount?.toLocaleString()}</td>
                      <td className="p-4 text-slate-300">{s.cgpa_requirement || 'None'}</td>
                      <td className="p-4 text-slate-300">{s.deadline}</td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleDelete(s.id)}
                          className="p-1.5 rounded-lg bg-rose-950/60 text-rose-300 hover:bg-rose-900 border border-rose-800/50 transition-colors"
                          title="Deactivate"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Add New Scholarship Record</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateOrUpdate} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Scholarship Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. AICTE Pragati Fellowship"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Provider</label>
                  <input
                    type="text"
                    required
                    value={formData.provider}
                    onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                  >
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
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Grant Amount ($)</label>
                  <input
                    type="number"
                    required
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Target Degree</label>
                  <input
                    type="text"
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Eligibility Criteria Text</label>
                <textarea
                  rows={2}
                  required
                  value={formData.eligibility_rules}
                  onChange={(e) => setFormData({ ...formData, eligibility_rules: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Min CGPA Required</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.cgpa_requirement}
                    onChange={(e) => setFormData({ ...formData, cgpa_requirement: parseFloat(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Income Limit ($)</label>
                  <input
                    type="number"
                    value={formData.income_limit}
                    onChange={(e) => setFormData({ ...formData, income_limit: parseFloat(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Application URL</label>
                  <input
                    type="text"
                    value={formData.application_link}
                    onChange={(e) => setFormData({ ...formData, application_link: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Deadline Date</label>
                  <input
                    type="date"
                    required
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-800 text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 text-white font-bold"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
