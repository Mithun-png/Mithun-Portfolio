import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Send, Palette, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isBursting, setIsBursting] = useState(false);

  const { theme, toggleTheme, isPurple } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'internships', 'about', 'certifications', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const headerOffset = 80;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const handleThemeBurst = (e) => {
    e.preventDefault();
    setIsBursting(true);
    toggleTheme();
    setTimeout(() => setIsBursting(false), 600);
  };

  const navLinks = [
    { name: 'Internships', href: '#internships', id: 'internships' },
    { name: 'About & Exp', href: '#about', id: 'about' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#020617]/95 backdrop-blur-md py-3 shadow-xl shadow-slate-950/40 border-b border-slate-800/80' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="flex flex-col">
              <span className="font-sans font-extrabold text-lg text-white group-hover:text-slate-200 transition-colors flex items-center gap-2 tracking-tight">
                Mithun S
                <span className={`w-2.5 h-2.5 rounded-full animate-pulse transition-colors duration-500 ${
                  isPurple ? 'bg-[#c084fc] shadow-[0_0_10px_#c084fc]' : 'bg-[#00ff66] shadow-[0_0_10px_#00ff66]'
                }`}></span>
              </span>
              <span className="text-[11px] text-slate-400 font-mono tracking-tight">Full Stack Developer</span>
            </div>
          </a>

          {/* Navigation Bar (Desktop) */}
          <nav className={`hidden lg:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-full border border-slate-800 backdrop-blur-md transition-all duration-500 shadow-md ${
            isPurple ? 'hover:border-purple-500/50' : 'hover:border-green-500/50'
          }`}>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-4 py-1.5 text-xs font-medium font-sans rounded-full transition-all duration-200 cursor-pointer ${
                  activeSection === link.id
                    ? isPurple
                      ? 'text-purple-300 bg-slate-800/90 shadow-[0_0_15px_rgba(168,85,247,0.35)] border border-purple-500/40 font-semibold'
                      : 'text-green-300 bg-slate-800/90 shadow-[0_0_15px_rgba(34,197,94,0.35)] border border-green-500/40 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs & Animated Theme Switcher Burst Button */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Burst Theme Switcher Button */}
            <div className="relative">
              {/* Particle Explosion Ring */}
              {isBursting && (
                <span className={`absolute inset-0 rounded-xl burst-ring pointer-events-none ${
                  isPurple ? 'border-2 border-[#c084fc] bg-purple-500/20' : 'border-2 border-[#00ff66] bg-green-500/20'
                }`} />
              )}

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={handleThemeBurst}
                className={`relative flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-bold rounded-xl bg-slate-900 border transition-all duration-300 cursor-pointer shadow-md overflow-hidden ${
                  isPurple 
                    ? 'text-purple-300 border-purple-500/40 hover:border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.25)]' 
                    : 'text-green-300 border-green-500/40 hover:border-green-400 shadow-[0_0_15px_rgba(34,197,94,0.25)]'
                }`}
                title="Click to burst & switch theme"
              >
                <Palette className={`w-4 h-4 transition-transform duration-500 ${isBursting ? 'rotate-180 scale-125' : ''} ${
                  isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]'
                }`} />
                <span className="capitalize">{theme} Theme</span>
              </motion.button>
            </div>

            <button
              onClick={onOpenResume}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-all duration-200 shadow-sm cursor-pointer ${
                isPurple ? 'hover:border-purple-500/60 hover:text-purple-300' : 'hover:border-green-500/60 hover:text-green-300'
              }`}
            >
              <FileText className={`w-3.5 h-3.5 ${isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]'}`} />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className={`flex items-center gap-2 px-4.5 py-2 text-xs font-mono font-bold rounded-xl text-slate-950 transition-all duration-300 cursor-pointer ${
                isPurple
                  ? 'bg-gradient-to-r from-purple-500 to-[#c084fc] hover:from-[#c084fc] hover:to-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                  : 'bg-gradient-to-r from-green-500 to-[#00ff66] hover:from-[#00ff66] hover:to-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)]'
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile Menu Button & Mobile Theme Switcher */}
          <div className="flex lg:hidden items-center gap-2">
            
            {/* Mobile Theme Switcher */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleThemeBurst}
              className={`p-2 rounded-xl bg-slate-900 border transition-all ${
                isPurple ? 'border-purple-500/50 text-[#c084fc]' : 'border-green-500/50 text-[#00ff66]'
              }`}
              aria-label="Switch theme"
            >
              <Palette className="w-5 h-5" />
            </motion.button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#020617]/98 border-b border-slate-800 backdrop-blur-2xl px-4 pt-3 pb-6 mt-2 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-between cursor-pointer ${
                    activeSection === link.id
                      ? isPurple
                        ? 'bg-slate-900 text-[#c084fc] border border-purple-500/40 font-bold shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                        : 'bg-slate-900 text-[#00ff66] border border-green-500/40 font-bold shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                      : 'text-slate-300 hover:bg-slate-900/80 active:bg-slate-900'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono text-slate-500">→</span>
                </a>
              ))}
              
              <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-2.5">
                <button
                  onClick={handleThemeBurst}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-mono font-bold rounded-xl bg-slate-900 border transition-all ${
                    isPurple ? 'text-purple-300 border-purple-500/40' : 'text-green-300 border-green-500/40'
                  }`}
                >
                  <Palette className="w-4 h-4" />
                  <span>Switch to {isPurple ? 'Neon Green' : 'Neon Purple'} Theme</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-mono rounded-xl bg-slate-900 text-slate-200 border border-slate-700 cursor-pointer"
                >
                  <FileText className={`w-4 h-4 ${isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]'}`} />
                  <span>View Resume</span>
                </button>

                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-mono rounded-xl text-slate-950 font-bold cursor-pointer transition-all ${
                    isPurple
                      ? 'bg-gradient-to-r from-purple-500 to-[#c084fc] shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                      : 'bg-gradient-to-r from-green-500 to-[#00ff66] shadow-[0_0_20px_rgba(34,197,94,0.4)]'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
