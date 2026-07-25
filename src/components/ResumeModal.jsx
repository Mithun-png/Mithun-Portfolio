import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, Mail, MapPin, Briefcase, GraduationCap, Code, Award } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/85 backdrop-blur-md">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          
          {/* Header Toolbar */}
          <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-slate-200 font-mono text-xs sm:text-sm font-semibold overflow-hidden">
              <FileText className="w-4 h-4 text-[#00ff66] shrink-0" />
              <span className="truncate">Resume Preview - Mithun S.pdf</span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-green-300 hover:bg-slate-800 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#00ff66]" />
                <span className="hidden sm:inline">Print / Save PDF</span>
                <span className="sm:hidden">PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-green-400 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body Resume Sheet */}
          <div className="p-4 sm:p-8 overflow-y-auto space-y-6 sm:space-y-8 bg-slate-950/80 text-slate-200 print:bg-white print:text-black font-sans">
            
            {/* Header */}
            <div className="border-b border-slate-800 pb-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">MITHUN S</h1>
                  <p className="text-[#00ff66] font-mono text-xs sm:text-sm font-semibold mt-0.5">Full Stack & Frontend Developer</p>
                </div>
                <div className="flex flex-col gap-1 text-xs font-mono text-slate-400 sm:text-right">
                  <span className="flex items-center gap-1 sm:justify-end">
                    <Mail className="w-3.5 h-3.5 text-[#00ff66]" /> smithun.pillai@gmail.com
                  </span>
                  <span className="flex items-center gap-1 sm:justify-end">
                    <MapPin className="w-3.5 h-3.5 text-[#00ff66]" /> Krishnagiri, Tamil Nadu, India
                  </span>
                  <span className="flex items-center gap-2 sm:justify-end pt-1">
                    <a href="https://github.com/Mithun-png" target="_blank" rel="noreferrer" className="text-green-300 underline">GitHub</a>
                    <span>•</span>
                    <a href="https://linkedin.com/in/s-mithun" target="_blank" rel="noreferrer" className="text-green-300 underline">LinkedIn</a>
                  </span>
                </div>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold text-[#00ff66] uppercase tracking-wider flex items-center gap-2">
                <Code className="w-4 h-4" /> Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Motivated Software Engineer and Electronics & Communication Engineering undergraduate (2022–2026) specializing in React.js frontend development, Node.js RESTful APIs, and full-stack web applications. Demonstrated internship experience crafting clean component architectures, responsive web UIs, and integrating machine learning APIs.
              </p>
            </div>

            {/* Internship Experience */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold text-[#00ff66] uppercase tracking-wider flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Internship Experience
              </h2>

              <div className="space-y-3.5">
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">Full Stack Developer Intern</h3>
                      <p className="text-xs font-mono text-green-300">Maiyyam Knowledge and Careers Pvt Ltd</p>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800 mt-1 sm:mt-0">
                      Jun 2024 - Aug 2024
                    </span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside pt-1">
                    <li>Engineered responsive full-stack features using React, Node.js, and Express.</li>
                    <li>Designed normalized MySQL database tables and integrated RESTful endpoints.</li>
                    <li>Improved API response times and built interactive analytics user dashboards.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">Frontend Developer Intern</h3>
                      <p className="text-xs font-mono text-green-300">Code Infinite</p>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800 mt-1 sm:mt-0">
                      Jan 2023 - Jun 2023
                    </span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside pt-1">
                    <li>Developed modular, reusable React components with optimized state management.</li>
                    <li>Ensured cross-browser compatibility and mobile responsiveness across multiple screen breakpoints.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Certifications Section */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-[#00ff66] uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4" /> Certifications & Credentials
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-white">Azure AI Fundamentals</strong>
                  <p className="text-[#00ff66] font-semibold mt-0.5">Microsoft (Certified)</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-white">Cloud Computing</strong>
                  <p className="text-emerald-300 font-semibold mt-0.5">NPTEL</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-white">Full Stack Development</strong>
                  <p className="text-green-300 font-semibold mt-0.5">Maiyyam Knowledge & Careers</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-white">Python Programming</strong>
                  <p className="text-lime-300 font-semibold mt-0.5">PrepInsta</p>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-[#00ff66] uppercase tracking-wider">Technical Skills</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-slate-200">Languages & Core:</strong>
                  <p className="text-slate-400 mt-1">JavaScript (ES6+), Python, HTML5, CSS3</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-slate-200">Frontend:</strong>
                  <p className="text-slate-400 mt-1">React.js, Component Architecture, State Management, Responsive Design</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-slate-200">Backend & Frameworks:</strong>
                  <p className="text-slate-400 mt-1">Node.js, Express.js, FastAPI, Streamlit, RESTful APIs</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-slate-200">Databases & Tools:</strong>
                  <p className="text-slate-400 mt-1">MySQL, Postman, Git, GitHub, Azure AI Fundamentals</p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-[#00ff66] uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Education
              </h2>
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white">B.E. in Electronics and Communication Engineering</h3>
                  <p className="text-xs font-mono text-slate-400">SNS College of Technology, Coimbatore</p>
                </div>
                <span className="text-xs font-mono text-[#00ff66] font-semibold">2022 - 2026</span>
              </div>
            </div>

          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
