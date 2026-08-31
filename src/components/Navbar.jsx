import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Send, ArrowRight } from 'lucide-react';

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
        const headerOffset = 90;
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
    { name: 'About & Exp', href: '#about', id: 'about' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 pt-5 px-4">
      <nav className={`max-w-6xl mx-auto flex items-center justify-between bg-black/75 backdrop-blur-xl border border-white/10 rounded-full px-5 sm:px-7 py-3 transition-all duration-300 shadow-2xl ${
        scrolled ? 'border-red-500/20 shadow-[0_10px_35px_rgba(0,0,0,0.8)]' : ''
      }`}>
        
        {/* Logo Brand with Red Noir Diamond */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-5 h-5 bg-[#ef233c] rounded-sm rotate-45 group-hover:scale-110 group-hover:shadow-[0_0_15px_#ef233c] transition-all duration-300"></div>
          <div className="flex flex-col">
            <span className="font-manrope font-bold text-base sm:text-lg text-white tracking-tight group-hover:text-red-100 transition-colors">
              Mithun S
            </span>
            <span className="text-[10px] text-zinc-400 font-mono tracking-wider -mt-0.5">AI & Full Stack</span>
          </div>
        </a>

        {/* Navigation Bar (Desktop) */}
        <div className="hidden lg:flex items-center gap-1.5 bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`px-3.5 py-1 text-xs font-medium font-manrope rounded-full transition-all duration-200 cursor-pointer ${
                activeSection === link.id
                  ? 'text-white bg-[#ef233c]/20 border border-[#ef233c]/50 shadow-[0_0_15px_rgba(239,35,60,0.3)] font-semibold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action CTAs */}
        <div className="hidden md:flex items-center gap-3">
          
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-manrope font-semibold text-zinc-300 hover:text-white rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#ef233c]" />
            <span>Resume</span>
          </button>

          {/* Red Noir Get In Touch Pill Button */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white/5 px-5 py-2 transition-transform active:scale-95 cursor-pointer shadow-[0_0_20px_rgba(239,35,60,0.15)] hover:shadow-[0_0_25px_rgba(239,35,60,0.35)]"
          >
            <span className="absolute inset-0 border border-red-500/30 rounded-full"></span>
            <span className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_75%,#ef233c_100%)] opacity-0 group-hover:opacity-100 transition-opacity"></span>
            <span className="absolute inset-[1px] rounded-full bg-black"></span>
            <span className="relative z-10 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              Contact <ArrowRight className="w-3 h-3 text-[#ef233c] group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden max-w-6xl mx-auto mt-2 bg-black/95 border border-white/10 rounded-2xl backdrop-blur-2xl px-5 py-5 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between cursor-pointer ${
                    activeSection === link.id
                      ? 'bg-[#ef233c]/15 text-white border border-[#ef233c]/40 font-bold'
                      : 'text-zinc-300 hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono text-zinc-500">→</span>
                </a>
              ))}
              
              <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-manrope font-semibold rounded-full bg-white/5 text-white border border-white/10 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#ef233c]" />
                  <span>View Resume</span>
                </button>

                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-manrope font-bold rounded-full bg-[#ef233c] text-white shadow-[0_0_20px_rgba(239,35,60,0.4)] cursor-pointer"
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

