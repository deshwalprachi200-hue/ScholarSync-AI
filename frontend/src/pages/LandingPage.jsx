import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, Zap, Shield, ChevronDown, Compass, Award, Sliders, BarChart } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const stats = [
    { value: "1,000+", label: "Verified Active Scholarships" },
    { value: "$12.5M+", label: "Financial Aid Pool" },
    { value: "98.4%", label: "Recommendation Precision" },
    { value: "25,000+", label: "Students Empowered" },
  ];

  const workflow = [
    {
      step: "01",
      title: "Build Student Profile",
      desc: "Input your degree, course, branch, CGPA, family income bracket, and preferences in under 2 minutes."
    },
    {
      step: "02",
      title: "Hard Filter & XGBoost Ranking",
      desc: "Our engine executes hard constraint checks (income, CGPA, category, state) and ranks matches using XGBoost."
    },
    {
      step: "03",
      title: "SHAP Explainability & Feedback Loop",
      desc: "Review match scores with clear feature importance impact weights, rule checkmarks, and feedback learning triggers."
    }
  ];

  const testimonials = [
    {
      name: "Sneha Patel",
      role: "B.Tech AI & ML, IIT Bombay",
      grant: "$2,500 Google Generation Scholar",
      text: "ScholarSync AI eliminated all the noise. The XGBoost ranking model gave me a 94% match score, and the SHAP report showed exactly why my profile qualified!",
      avatar: "SP"
    },
    {
      name: "Vikram Sengupta",
      role: "M.Tech Data Science",
      grant: "$10,000 Adobe Women in Tech Grant",
      text: "I used to miss deadlines because criteria were buried in PDFs. ScholarSync AI matched my CGPA and income cap instantly across 1,000+ grants.",
      avatar: "VS"
    },
    {
      name: "Anjali Menon",
      role: "MBBS Scholar",
      grant: "$1,200 Tata Capital Pankh Fellow",
      text: "The RAG assistant is unreal. I asked 'B.Tech student with 8.5 CGPA' and it returned top 3 eligible grants with application advice!",
      avatar: "AM"
    }
  ];

  const faqs = [
    {
      q: "How does the ScholarSync AI hybrid recommendation pipeline work?",
      a: "Our system runs a 4-stage pipeline: (1) Hard Eligibility Filtering for income, CGPA, category, state, and course restrictions, (2) TF-IDF & Sentence Transformer vector similarity, (3) XGBoost ML ranking model, and (4) SHAP explainability layer."
    },
    {
      q: "What is the SHAP Feature Importance Explainer?",
      a: "SHAP calculates the exact percentage impact each feature contributes to your match score (e.g. +30% Academic CGPA, +20% Financial Need Index) so you have total transparency into why a scholarship is recommended."
    },
    {
      q: "How does the Feedback Learning Loop work?",
      a: "When you click, save, apply, or rate scholarships on your dashboard, ScholarSync AI records interaction feedback (`RecommendationFeedback`) to fine-tune your personalized vector weights."
    },
    {
      q: "How many scholarships are available in the database?",
      a: "ScholarSync AI hosts over 1,000+ verified scholarships across 9 categories (Engineering, Medical, Research, Women Empowerment, Government, Private, International, Sports, Arts)."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden border-b border-slate-800/60">
        
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-teal-500/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[250px] bg-sky-500/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-950/80 border border-teal-700/50 text-teal-300 text-xs font-semibold mb-8 shadow-lg shadow-teal-950/50">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>AI-Powered EdTech SaaS Platform 2026</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.15] mb-6">
            Find scholarships <br className="hidden sm:inline" />
            <span className="gradient-text">designed for your future.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 mb-10 leading-relaxed font-normal">
            AI-powered scholarship matching that discovers opportunities you are eligible for using XGBoost ranking models, SHAP explainability, and RAG vector search over 1,000+ verified grants.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/signup"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-500 via-sky-600 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-slate-950 font-extrabold text-base shadow-xl shadow-teal-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Build Student Profile
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-base transition-all"
            >
              Explore 1,000+ Grants
            </Link>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl glass-panel border border-slate-800/80">
            {stats.map((s, idx) => (
              <div key={idx} className="p-4 text-center">
                <div className="text-2xl sm:text-3xl font-black text-white gradient-text mb-1">{s.value}</div>
                <div className="text-xs font-semibold text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 border-b border-slate-800/60 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest font-bold text-teal-400 mb-2">Automated Discovery</h2>
            <h3 className="text-3xl font-extrabold text-white">How ScholarSync AI Recommends Grants</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workflow.map((w, idx) => (
              <div key={idx} className="glass-panel glass-panel-hover p-8 rounded-3xl relative flex flex-col justify-between">
                <div>
                  <span className="text-4xl font-black text-teal-400/40 mb-4 block font-mono">{w.step}</span>
                  <h4 className="text-lg font-bold text-white mb-3">{w.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* AI Recommendation Process & SHAP Explainability */}
      <section id="process" className="py-20 border-b border-slate-800/60 bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold mb-4 border border-teal-500/20">
              <Zap className="w-3.5 h-3.5" /> SHAP & XGBoost Powered
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Multi-Stage Hybrid AI Recommendation Engine
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Our hybrid recommendation architecture combines hard eligibility filtering, semantic vector similarity, XGBoost model ranking, and SHAP explainability.
            </p>

            <div className="space-y-4">
              {[
                { title: "Hard Eligibility Filter", desc: "Eliminates failing income caps, CGPA requirements, gender restrictions, and state domiciles." },
                { title: "Academic Match (30%)", desc: "Evaluates CGPA and 12th percentage baseline thresholds." },
                { title: "Eligibility Strictness (25%)", desc: "Rewards higher safety margins above baseline requirements." },
                { title: "Financial Need Index (20%)", desc: "Calculates family income brackets and prioritizes income-capped grants." },
                { title: "Course & Skills Match (15%)", desc: "Sentence-Transformer vector similarity between student major and scholarship terms." },
                { title: "Feedback Learning Loop (10%)", desc: "Incorporates save, apply, and rating history to continuously tune recommendations." }
              ].map((f, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">{f.title}</h4>
                    <p className="text-xs text-slate-400">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Card Mockup */}
          <div className="glass-panel p-8 rounded-3xl border border-teal-500/20 relative">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div>
                <div className="text-xs font-semibold text-teal-400 uppercase tracking-wider">Sample SHAP Explainability Report</div>
                <h4 className="text-lg font-bold text-white">AICTE Pragati Scholarship</h4>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-teal-500/20 text-teal-300 font-black text-xl border border-teal-500/30">
                94% Match
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                <span>Academic Standing (CGPA 8.5)</span>
                <span className="text-teal-400 font-bold">+30.0%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                <span>Mandatory Eligibility Margin</span>
                <span className="text-teal-400 font-bold">+25.0%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                <span>Financial Need Index ($4,200)</span>
                <span className="text-teal-400 font-bold">+20.0%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                <span>Course Compatibility (B.Tech CS)</span>
                <span className="text-teal-400 font-bold">+15.0%</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-teal-950/40 border border-teal-800/40 text-xs text-teal-200">
              <span className="font-bold block mb-1">AI Recommendation Summary:</span>
              "✓ Your B.Tech course matches eligibility criteria. ✓ Your CGPA is above required threshold. ✓ Your income satisfies financial requirements."
            </div>
          </div>

        </div>
      </section>

      {/* Student Testimonials */}
      <section className="py-20 border-b border-slate-800/60 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest font-bold text-teal-400 mb-2">Student Impact</h2>
            <h3 className="text-3xl font-extrabold text-white">Student Testimonials</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-3xl flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-teal-400 mb-4 bg-teal-950/60 border border-teal-800/40 px-3 py-1 rounded-full w-fit">
                    {t.grant}
                  </div>
                  <p className="text-sm text-slate-300 italic mb-6 leading-relaxed">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-sky-600 flex items-center justify-center font-bold text-slate-950 text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 border-b border-slate-800/60 bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-widest font-bold text-teal-400 mb-2">Got Questions?</h2>
            <h3 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-panel rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left font-bold text-white flex items-center justify-between gap-4 hover:bg-slate-800/50 transition-colors text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-teal-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-teal-950/60 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
            Ready to discover eligible scholarships?
          </h2>
          <p className="text-slate-300 text-base mb-8 max-w-xl mx-auto">
            Join thousands of students who unlocked financial grants with XGBoost ranking models and SHAP explainability.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-base shadow-xl shadow-teal-500/25 hover:scale-105 transition-all"
          >
            <Sparkles className="w-5 h-5" />
            Build Student Profile Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
