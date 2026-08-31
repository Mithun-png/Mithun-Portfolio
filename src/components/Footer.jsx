import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-black border-t border-white/5 relative overflow-hidden">
      
      {/* Background Watermark Branding (From Red Noir Reference) */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-20 whitespace-nowrap">
        <span className="text-[7rem] sm:text-[10rem] font-manrope font-black text-stroke tracking-tighter">
          MITHUN S
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Compact Small Bordered Container */}
        <div className="p-4 sm:p-6 rounded-2xl bg-black/80 border border-white/10 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          
          {/* Brand Name */}
          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 bg-[#ef233c] rounded-sm rotate-45 shadow-[0_0_8px_#ef233c]"></div>
            <span className="font-manrope font-bold text-sm text-white">
              Mithun S
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-xs font-mono text-zinc-400">AI Engineer & Full Stack Developer</span>
          </div>

          {/* Quick Nav Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-manrope text-zinc-400">
            <a href="#internships" className="hover:text-white hover:underline transition-colors">Internships</a>
            <a href="#about" className="hover:text-white hover:underline transition-colors">About</a>
            <a href="#certifications" className="hover:text-white hover:underline transition-colors">Certifications</a>
            <a href="#skills" className="hover:text-white hover:underline transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white hover:underline transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white hover:underline transition-colors">Contact</a>
          </div>

          {/* Socials & Back-To-Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Mithun-png"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-white/5 text-zinc-400 border border-white/10 hover:text-white hover:border-red-500/40 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://linkedin.com/in/s-mithun"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-white/5 text-zinc-400 border border-white/10 hover:text-white hover:border-red-500/40 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/5 text-zinc-400 border border-white/10 hover:text-[#ef233c] hover:border-red-500/40 transition-colors ml-1 cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        <div className="pt-6 text-center text-[11px] font-mono text-zinc-500">
          © {new Date().getFullYear()} Mithun S • Built with React, Tailwind CSS, Framer Motion & Red Noir Theme.
        </div>

      </div>
    </footer>
  );
}

