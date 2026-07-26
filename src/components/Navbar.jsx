import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Send } from 'lucide-react';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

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

  const navLinks = [
    { name: 'Internships', href: '#internships', id: 'internships' },
    { name: 'About & Education', href: '#about', id: 'about' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#020617]/95 backdrop-blur-md py-3 shadow-xl shadow-green-950/20 border-b border-slate-800/80' 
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
              <span className="font-sans font-extrabold text-lg text-white group-hover:text-green-400 transition-colors flex items-center gap-2 tracking-tight">
                Mithun S
                <span className="w-2.5 h-2.5 rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66] animate-pulse"></span>
              </span>
              <span className="text-[11px] text-slate-400 font-mono tracking-tight">Full Stack Developer</span>
            </div>
          </a>

          {/* Navigation Bar (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-full border border-slate-800 hover:border-green-500/50 backdrop-blur-md transition-all duration-300 shadow-md">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-4 py-1.5 text-xs font-medium font-sans rounded-full transition-all duration-200 cursor-pointer ${
                  activeSection === link.id
                    ? 'text-green-300 bg-slate-800/90 shadow-[0_0_15px_rgba(34,197,94,0.3)] border border-green-500/40 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-4 py-2 text-xs font-mono font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-green-500/60 hover:text-green-300 transition-all duration-200 shadow-sm cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#00ff66]" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="flex items-center gap-2 px-4.5 py-2 text-xs font-mono font-bold rounded-xl bg-gradient-to-r from-green-500 to-[#00ff66] hover:from-[#00ff66] hover:to-green-400 text-slate-950 transition-all duration-200 shadow-[0_0_20px_rgba(34,197,94,0.35)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-green-400 transition-colors cursor-pointer"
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
                      ? 'bg-slate-900 text-[#00ff66] border border-green-500/40 font-bold shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                      : 'text-slate-300 hover:bg-slate-900/80 active:bg-slate-900'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono text-slate-500">→</span>
                </a>
              ))}
              <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-mono rounded-xl bg-slate-900 text-slate-200 border border-slate-700 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#00ff66]" />
                  <span>View Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-mono rounded-xl bg-[#00ff66] text-slate-950 font-bold cursor-pointer shadow-[0_0_20px_rgba(34,197,94,0.4)]"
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
