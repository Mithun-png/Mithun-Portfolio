import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  FileText, 
  Send, 
  Check, 
  Copy, 
  ExternalLink,
  Code2,
  Sparkles,
  Layers,
  Award,
  FolderGit2,
  Terminal,
  Cpu
} from 'lucide-react';

export default function HeroBento({ onOpenResume, activeTab, setActiveTab }) {
  const [copied, setCopied] = useState(false);
  const email = "smithun.pillai@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: 'projects', label: 'PROJECTS', count: '10+' },
    { id: 'credentials', label: 'CREDENTIALS', count: '4' },
    { id: 'forge', label: 'FORGE', count: '15+' },
    { id: 'persona', label: 'PERSONA', count: 'INFO' },
  ];

  return (
    <section id="home" className="pt-32 pb-12 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Bento Hero Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 bento-card p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
          >
            <div className="space-y-6">
              
              {/* Status Pills */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-mono text-cyan-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                  </span>
                  <span>Open for opportunities</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Krishnagiri, TN</span>
                </div>
              </div>

              {/* Title & Headline */}
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight leading-[1.15]">
                  Mithun S — <br />
                  <span className="text-gradient-cyan">Full Stack & Software Developer</span>
                </h1>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Electronics & Communication Engineering student passionate about crafting sleek, high-performance web applications, modern component architectures, and responsive user experiences using <span className="text-slate-200 font-medium">React, Node.js, Python</span> and modern APIs.
                </p>
              </div>

            </div>

            {/* Quick Action CTAs */}
            <div className="pt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${email}?subject=Inquiry%20for%20Mithun%20S`}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-400 text-slate-950 font-mono font-bold text-xs hover:bg-cyan-300 transition-all duration-200 shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me</span>
              </a>

              <a
                href="https://github.com/Mithun-png"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-slate-200 font-mono font-semibold text-xs border border-slate-800 hover:border-cyan-400/50 hover:text-cyan-300 transition-all duration-200"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Profile</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-slate-200 font-mono font-semibold text-xs border border-slate-800 hover:border-cyan-400/50 hover:text-cyan-300 transition-all duration-200"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>View Resume</span>
              </button>

              <button
                onClick={handleCopyEmail}
                className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-cyan-400 transition-all"
                title="Copy Email"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

          </motion.div>

          {/* Right Hero Bento Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 bento-card p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">CORE METRICS</span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4">
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-2xl font-extrabold text-slate-100 font-mono">10+</span>
                  <p className="text-[11px] font-mono text-cyan-300 font-semibold">Live Repos</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-2xl font-extrabold text-slate-100 font-mono">2</span>
                  <p className="text-[11px] font-mono text-teal-300 font-semibold">Internships</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-2xl font-extrabold text-slate-100 font-mono">4</span>
                  <p className="text-[11px] font-mono text-violet-300 font-semibold">Credentials</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-2xl font-extrabold text-slate-100 font-mono">2026</span>
                  <p className="text-[11px] font-mono text-emerald-300 font-semibold">B.E. ECE</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-400 space-y-1">
              <span className="text-slate-200 font-semibold block">Primary Stack</span>
              <p className="text-cyan-300">React.js, Node.js, Python, FastAPI, MySQL, Streamlit</p>
            </div>

          </motion.div>

        </div>

        {/* Bento Sub-Navigation Tabs Bar (ayushcmd.me style) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bento-card border border-slate-800">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                const el = document.getElementById(tab.id);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-5 py-3 rounded-xl font-mono text-xs font-bold tracking-wider transition-all duration-200 flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                  : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                activeTab === tab.id ? 'bg-slate-950 text-cyan-300' : 'bg-slate-900 text-slate-400'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
