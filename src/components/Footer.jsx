import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { isPurple } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const statusDot = isPurple ? 'bg-[#c084fc]' : 'bg-[#00ff66]';

  return (
    <footer className="py-8 bg-[#020617] border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Small Bordered Container Fit in Size */}
        <div className="p-4 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          
          {/* Brand Name */}
          <div className="flex items-center gap-2">
            <span className="font-sans font-extrabold text-sm text-white flex items-center gap-1.5">
              Mithun S
              <span className={`w-2 h-2 rounded-full transition-colors duration-500 ${statusDot}`}></span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-400">Software Developer</span>
          </div>

          {/* Quick Nav Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <a href="#internships" className={`transition-colors ${isPurple ? 'hover:text-purple-400' : 'hover:text-green-400'}`}>Internships</a>
            <a href="#about" className={`transition-colors ${isPurple ? 'hover:text-purple-400' : 'hover:text-green-400'}`}>About</a>
            <a href="#certifications" className={`transition-colors ${isPurple ? 'hover:text-purple-400' : 'hover:text-green-400'}`}>Certifications</a>
            <a href="#skills" className={`transition-colors ${isPurple ? 'hover:text-purple-400' : 'hover:text-green-400'}`}>Skills</a>
            <a href="#projects" className={`transition-colors ${isPurple ? 'hover:text-purple-400' : 'hover:text-green-400'}`}>Projects</a>
            <a href="#contact" className={`transition-colors ${isPurple ? 'hover:text-purple-400' : 'hover:text-green-400'}`}>Contact</a>
          </div>

          {/* Socials & Back-To-Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Mithun-png"
              target="_blank"
              rel="noreferrer"
              className={`p-1.5 rounded-lg bg-slate-950 text-slate-400 border border-slate-800 transition-colors ${
                isPurple ? 'hover:text-[#c084fc]' : 'hover:text-[#00ff66]'
              }`}
              aria-label="GitHub"
            >
              <Github className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://linkedin.com/in/s-mithun"
              target="_blank"
              rel="noreferrer"
              className={`p-1.5 rounded-lg bg-slate-950 text-slate-400 border border-slate-800 transition-colors ${
                isPurple ? 'hover:text-[#c084fc]' : 'hover:text-[#00ff66]'
              }`}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={scrollToTop}
              className={`p-1.5 rounded-lg bg-slate-950 text-slate-400 border border-slate-800 transition-colors ml-1 cursor-pointer ${
                isPurple ? 'hover:text-[#c084fc]' : 'hover:text-[#00ff66]'
              }`}
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        <div className="pt-4 text-center text-[11px] font-mono text-slate-500">
          © {new Date().getFullYear()} Mithun S. Built with React, Tailwind CSS & Framer Motion.
        </div>

      </div>
    </footer>
  );
}
