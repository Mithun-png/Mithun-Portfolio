import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  MapPin, 
  ArrowRight, 
  FileText, 
  Check, 
  Copy,
  Code2,
  Zap,
  Globe,
  Sparkles,
  Bot,
  BrainCircuit
} from 'lucide-react';

export default function Hero({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const email = "smithun.pillai@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSocialClick = (e, url) => {
    e.preventDefault();
    const target = e.currentTarget;
    target.classList.add('scale-125', 'shadow-[0_0_30px_#ef233c]', 'border-red-500');
    
    setTimeout(() => {
      target.classList.remove('scale-125', 'shadow-[0_0_30px_#ef233c]', 'border-red-500');
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 300);
  };

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Background Ambient Spotlight Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-red-600/8 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-red-600/5 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Red Noir Live Status Pill */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-manrope backdrop-blur-md shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ef233c]"></span>
                </span>
                <span className="text-red-100/90 font-medium">Open for Full-Time Roles & Internships</span>
                <ArrowRight className="w-3 h-3 text-[#ef233c]" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/5 text-xs font-mono text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-[#ef233c]" />
                <span>Krishnagiri, Tamil Nadu</span>
              </div>
            </div>

            {/* Main Headline with Red Noir Typography */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tighter font-manrope leading-[1.08] text-white">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50">
                  Engineering AI &
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50">
                  Modern <span className="text-[#ef233c] inline-block relative">
                    Web Systems
                    <svg className="absolute w-full h-3 -bottom-2 left-0 text-[#ef233c] opacity-70" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                  </span>
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl font-bold text-zinc-200 flex items-center gap-2 pt-1 font-manrope">
                <span className="text-[#ef233c]">Mithun S</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400 text-base font-normal">AI Engineer & Full Stack Developer</span>
              </p>
            </div>

            {/* Bio summary */}
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl font-light">
              Specialized in building enterprise <span className="text-white font-medium">Retrieval-Augmented Generation (RAG)</span> systems, autonomous agent workflows, and responsive full-stack applications with <span className="text-zinc-200 font-medium">LangChain, LangGraph, Python, FastAPI, React.js & Pinecone</span>.
            </p>

            {/* Action CTAs */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              
              {/* Shiny CTA Button with Rotating Crimson Border */}
              <button
                onClick={(e) => handleScrollToSection(e, 'projects')}
                className="shiny-cta group"
              >
                <span className="relative z-10 flex items-center gap-2 text-white font-manrope font-semibold text-sm">
                  Explore Projects <ArrowRight className="w-4 h-4 text-[#ef233c] transition-transform group-hover:translate-x-1" />
                </span>
              </button>

              <button
                onClick={onOpenResume}
                className="group px-6 py-3.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 font-manrope font-semibold text-sm hover:text-white hover:bg-zinc-800 transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <FileText className="w-4 h-4 text-[#ef233c] group-hover:scale-110 transition-transform" />
                <span>View Resume</span>
              </button>

              {/* Social Connections */}
              <div className="flex items-center gap-2 ml-1 sm:ml-2 border-l border-zinc-800 pl-4 py-1">
                <motion.button
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => handleSocialClick(e, 'https://github.com/Mithun-png')}
                  className="p-2.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#ef233c]/60 transition-all duration-200 cursor-pointer"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => handleSocialClick(e, 'https://linkedin.com/in/s-mithun')}
                  className="p-2.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#ef233c]/60 transition-all duration-200 cursor-pointer"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </motion.button>

                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#ef233c]/60 transition-all duration-200 relative cursor-pointer"
                  aria-label="Copy Email"
                  title={email}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Core Tech Stack Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="text-zinc-500 font-bold uppercase tracking-wider text-[11px]">Core Stack:</span>
              {['LangChain', 'LangGraph', 'RAG Systems', 'FastAPI', 'Python', 'React.js', 'Pinecone', 'NumPy & Pandas'].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-zinc-300 hover:border-red-500/40 hover:text-white transition-colors duration-200">
                  {tech}
                </span>
              ))}
            </div>

          </motion.div>

          {/* Right Hero Visual Metric Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 relative border border-white/10 shadow-2xl group transition-all duration-300 hover:border-red-500/40 hover:shadow-[0_0_35px_rgba(239,35,60,0.15)]">
              
              {/* Card Header */}
              <div className="relative flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl border border-red-500/30 bg-red-500/10 flex items-center justify-center font-bold text-[#ef233c] shadow-sm">
                    <BrainCircuit className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-manrope text-white">Engineering Profile</h3>
                    <p className="text-xs font-mono text-zinc-400">AI & Full Stack Systems</p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono border bg-red-500/10 text-red-300 border-red-500/30 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#ef233c]"></span>
                  Active
                </span>
              </div>

              {/* Stats Grid */}
              <div className="relative grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black/70 border border-white/5 space-y-1 hover:border-red-500/30 transition-colors">
                  <span className="text-2xl font-extrabold text-white font-manrope">10+</span>
                  <p className="text-xs font-mono font-medium text-[#ef233c]">Projects Built</p>
                  <p className="text-[11px] text-zinc-500">RAG, LLMs, Full Stack</p>
                </div>

                <div className="p-4 rounded-xl bg-black/70 border border-white/5 space-y-1 hover:border-red-500/30 transition-colors">
                  <span className="text-2xl font-extrabold text-white font-manrope">2</span>
                  <p className="text-xs font-mono font-medium text-red-400">Software Internships</p>
                  <p className="text-[11px] text-zinc-500">Maiyyam & Code Infinite</p>
                </div>

                <div className="p-4 rounded-xl bg-black/70 border border-white/5 space-y-1 hover:border-red-500/30 transition-colors">
                  <span className="text-2xl font-extrabold text-white font-manrope">2026</span>
                  <p className="text-xs font-mono font-medium text-[#ef233c]">Engineering Degree</p>
                  <p className="text-[11px] text-zinc-500">B.E. ECE Graduate</p>
                </div>

                <div className="p-4 rounded-xl bg-black/70 border border-white/5 space-y-1 hover:border-red-500/30 transition-colors">
                  <span className="text-2xl font-extrabold text-white font-manrope">100%</span>
                  <p className="text-xs font-mono font-medium text-red-300">Original Repos</p>
                  <p className="text-[11px] text-zinc-500">Live GitHub API</p>
                </div>
              </div>

              {/* Capability Features */}
              <div className="relative space-y-2.5 pt-2">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-black/50 border border-white/5 text-xs text-zinc-300">
                  <Zap className="w-4 h-4 shrink-0 text-[#ef233c]" />
                  <span>Retrieval-Augmented Generation with strict Gemini zero-hallucination guardrails</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-black/50 border border-white/5 text-xs text-zinc-300">
                  <Globe className="w-4 h-4 shrink-0 text-red-400" />
                  <span>Production-ready FastAPI & React TypeScript application design</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

