import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Internships from './components/Internships';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-black text-white selection:bg-[#ef233c] selection:text-white relative font-inter overflow-x-hidden">
        
        {/* Global Red Noir Atmospheric Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#140303] via-[#050505] to-black"></div>
          {/* Animated Parallax Starfield */}
          <div className="absolute top-0 left-0 w-[1px] h-[1px] bg-transparent stars-1"></div>
          <div className="absolute top-0 left-0 w-[2px] h-[2px] bg-transparent stars-2"></div>
          {/* Subtle Ambient Red Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-red-600/5 rounded-full blur-[140px]"></div>
          <div className="absolute bottom-1/3 right-10 w-[500px] h-[500px] bg-red-600/4 rounded-full blur-[160px]"></div>
          {/* Subtle Noir Grid Pattern with Radial Mask */}
          <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(circle_at_center,black_45%,transparent_85%)]"></div>
        </div>

        {/* Top Header Blur Gradient */}
        <div className="gradient-blur"></div>

        {/* Interactive Cursor Spotlight Glow */}
        <CursorGlow />

        {/* Navigation Header */}
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        {/* Main Page Sections */}
        <main className="relative z-10">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <Internships />
          <Experience />
          <Certifications />
          <Skills />
          <Projects />
          <Contact />
        </main>

        {/* Compact Bordered Footer */}
        <Footer />

        {/* Interactive Resume Sheet Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

      </div>
    </ThemeProvider>
  );
}

