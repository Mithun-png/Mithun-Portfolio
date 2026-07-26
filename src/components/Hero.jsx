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
  Globe
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Hero({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const email = "smithun.pillai@gmail.com";
  const { isPurple } = useTheme();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSocialClick = (e, url) => {
    e.preventDefault();
    const target = e.currentTarget;
    target.classList.add('scale-125', isPurple ? 'shadow-[0_0_30px_#c084fc]' : 'shadow-[0_0_30px_#00ff66]', isPurple ? 'border-purple-400' : 'border-green-400');
    
    setTimeout(() => {
      target.classList.remove('scale-125', 'shadow-[0_0_30px_#c084fc]', 'shadow-[0_0_30px_#00ff66]', 'border-purple-400', 'border-green-400');
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 300);
  };

  const handleContactScroll = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const accentColor = isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]';
  const statusBg = isPurple ? 'bg-[#c084fc]' : 'bg-[#00ff66]';

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] blur-[140px] rounded-full pointer-events-none -z-10 transition-colors duration-500 ${
        isPurple ? 'bg-purple-500/10' : 'bg-green-500/10'
      }`} />
      <div className={`absolute top-1/3 right-10 w-[350px] h-[350px] blur-[130px] rounded-full pointer-events-none -z-10 transition-colors duration-500 ${
        isPurple ? 'bg-fuchsia-500/10' : 'bg-emerald-500/10'
      }`} />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.3] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-3">
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono backdrop-blur-md shadow-sm transition-colors duration-500 ${
                isPurple ? 'text-purple-300' : 'text-green-300'
              }`}>
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${statusBg}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${statusBg}`}></span>
                </span>
                <span>Open for Full-Time Roles & Internships</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-400">
                <MapPin className={`w-3.5 h-3.5 ${accentColor}`} />
                <span>Krishnagiri, Tamil Nadu</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                Crafting High Impact <br />
                <span className="text-gradient-primary">Web & Software Solutions</span>
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-slate-200 flex items-center gap-2">
                <span className={accentColor}>Mithun S</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400 text-lg font-normal">Full Stack & Frontend Developer</span>
              </p>
            </div>

            {/* Bio summary */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
              Electronics & Communication Engineering student skilled in developing responsive React web interfaces, robust REST APIs, and modern component architectures with <span className="text-white font-medium">JavaScript, Python, Node.js & MySQL</span>.
            </p>

            {/* Action CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenResume}
                className={`group flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 font-mono font-semibold text-sm border transition-all duration-300 cursor-pointer ${
                  isPurple
                    ? 'text-purple-300 border-purple-500/40 hover:border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]'
                    : 'text-green-300 border-green-500/40 hover:border-green-400 shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]'
                }`}
              >
                <FileText className={`w-4 h-4 ${accentColor} group-hover:scale-110 transition-transform`} />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                onClick={handleContactScroll}
                className={`flex items-center gap-2 px-6 py-3.5 rounded-xl text-slate-950 font-bold text-sm transition-all duration-300 cursor-pointer ${
                  isPurple
                    ? 'bg-gradient-to-r from-purple-500 to-[#c084fc] hover:from-[#c084fc] hover:to-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.4)]'
                    : 'bg-gradient-to-r from-green-500 to-[#00ff66] hover:from-[#00ff66] hover:to-green-400 shadow-[0_0_25px_rgba(34,197,94,0.4)]'
                }`}
              >
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Social Connections */}
              <div className="flex items-center gap-2 ml-1 sm:ml-2 border-l border-slate-800 pl-4 py-1">
                <motion.button
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => handleSocialClick(e, 'https://github.com/Mithun-png')}
                  className={`p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 transition-all duration-200 cursor-pointer ${
                    isPurple ? 'hover:text-[#c084fc] hover:border-purple-500/40' : 'hover:text-[#00ff66] hover:border-green-500/40'
                  }`}
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => handleSocialClick(e, 'https://linkedin.com/in/s-mithun')}
                  className={`p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 transition-all duration-200 cursor-pointer ${
                    isPurple ? 'hover:text-[#c084fc] hover:border-purple-500/40' : 'hover:text-[#00ff66] hover:border-green-500/40'
                  }`}
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </motion.button>

                <button
                  onClick={handleCopyEmail}
                  className={`p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 transition-all duration-200 relative cursor-pointer ${
                    isPurple ? 'hover:text-[#c084fc] hover:border-purple-500/40' : 'hover:text-[#00ff66] hover:border-green-500/40'
                  }`}
                  aria-label="Copy Email"
                  title={email}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Tech Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-slate-500">Core Stack:</span>
              {['React.js', 'Node.js', 'Python', 'FastAPI', 'MySQL', 'Tailwind CSS'].map((tech) => (
                <span key={tech} className={`px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-800 transition-colors duration-300 ${
                  isPurple ? 'text-purple-300/90' : 'text-green-300/90'
                }`}>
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
            <div className={`glass-card rounded-2xl p-6 sm:p-8 space-y-6 relative border border-slate-800 shadow-2xl group transition-all duration-300 ${
              isPurple ? 'hover:border-purple-500/50' : 'hover:border-green-500/50'
            }`}>
              
              <div className={`absolute -inset-0.5 rounded-2xl blur-lg opacity-30 group-hover:opacity-60 transition duration-500 pointer-events-none ${
                isPurple 
                  ? 'bg-gradient-to-r from-purple-500/20 via-fuchsia-500/20 to-indigo-500/20' 
                  : 'bg-gradient-to-r from-green-500/20 via-emerald-500/20 to-lime-500/20'
              }`}></div>

              <div className="relative flex items-center justify-between pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold ${
                    isPurple ? 'bg-purple-500/10 border-purple-500/30 text-[#c084fc]' : 'bg-green-500/10 border-green-500/30 text-[#00ff66]'
                  }`}>
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Engineering Profile</h3>
                    <p className="text-xs font-mono text-slate-400">Full Stack & Frontend</p>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[11px] font-mono border flex items-center gap-1.5 ${
                  isPurple ? 'bg-purple-500/10 text-purple-300 border-purple-500/30' : 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${statusBg}`}></span>
                  Active
                </span>
              </div>

              <div className="relative grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <span className="text-2xl font-extrabold text-white font-mono">10+</span>
                  <p className={`text-xs font-mono font-medium ${isPurple ? 'text-purple-300' : 'text-green-300'}`}>Projects Built</p>
                  <p className="text-[11px] text-slate-500">React, Node, Python</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <span className="text-2xl font-extrabold text-white font-mono">2</span>
                  <p className={`text-xs font-mono font-medium ${isPurple ? 'text-fuchsia-300' : 'text-emerald-300'}`}>Software Internships</p>
                  <p className="text-[11px] text-slate-500">Maiyyam & Code Infinite</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <span className="text-2xl font-extrabold text-white font-mono">2026</span>
                  <p className={`text-xs font-mono font-medium ${isPurple ? 'text-purple-300' : 'text-lime-300'}`}>Engineering Degree</p>
                  <p className="text-[11px] text-slate-500">B.E. ECE Graduate</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <span className="text-2xl font-extrabold text-white font-mono">100%</span>
                  <p className={`text-xs font-mono font-medium ${accentColor}`}>Original Repos</p>
                  <p className="text-[11px] text-slate-500">Live GitHub API</p>
                </div>
              </div>

              <div className="relative space-y-2.5 pt-2">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-300">
                  <Zap className={`w-4 h-4 shrink-0 ${accentColor}`} />
                  <span>High performance component architecture & state management</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-300">
                  <Globe className={`w-4 h-4 shrink-0 ${isPurple ? 'text-fuchsia-400' : 'text-emerald-400'}`} />
                  <span>REST API integration & MySQL database design</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
