import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Mail, Github, Linkedin, FileText, Check, Copy, ExternalLink, ArrowRight, Code } from 'lucide-react';

export default function BentoPersona({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const email = "smithun.pillai@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="persona" className="py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">// PERSONA & PROFILE</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-1">
            About <span className="text-gradient-cyan">Mithun S</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main About Persona Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="lg:col-span-8 bento-card p-6 sm:p-8 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800/80">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-100">Full Stack & Software Engineer</h3>
                  <p className="text-xs font-mono text-cyan-400">Krishnagiri, Tamil Nadu, India</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Motivated Software Engineer and Electronics & Communication Engineering undergraduate (2022–2026) specializing in React.js frontend development, Node.js RESTful APIs, and full-stack web applications. Demonstrated internship experience crafting clean component architectures, responsive web UIs, and integrating machine learning APIs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-slate-400 block text-[10px]">DEGREE:</span>
                  <span className="text-slate-200 font-bold">B.E. ECE (2022 - 2026)</span>
                  <p className="text-[11px] text-cyan-300">SNS College of Technology</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-slate-400 block text-[10px]">LOCATION:</span>
                  <span className="text-slate-200 font-bold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Krishnagiri, TN
                  </span>
                  <p className="text-[11px] text-emerald-400">Open for Relocation</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-xs font-mono font-bold text-slate-200 border border-slate-800 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>View Full Resume</span>
              </button>

              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-xs font-mono font-bold text-slate-950 transition-all shadow-[0_0_15px_rgba(34,211,238,0.25)]"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>
            </div>
          </motion.div>

          {/* Connect Links Persona Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="lg:col-span-4 bento-card p-6 sm:p-8 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">// SOCIAL PROFILES</span>
              <h3 className="text-lg font-bold text-slate-100">Connect Online</h3>

              <div className="space-y-2.5">
                <a
                  href="https://github.com/Mithun-png"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>GitHub (@Mithun-png)</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>

                <a
                  href="https://linkedin.com/in/s-mithun"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn (s-mithun)</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-slate-300 truncate select-all">{email}</span>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-cyan-400 transition-colors shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
