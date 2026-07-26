import React, { useState } from 'react';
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
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-green-500/30 selection:text-green-300 relative font-sans">
      
      {/* Interactive Cursor Spotlight Glow */}
      <CursorGlow />

      {/* Navigation Header */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Page Sections */}
      <main>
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
  );
}
