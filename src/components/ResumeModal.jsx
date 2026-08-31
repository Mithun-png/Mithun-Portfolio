import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Download, 
  FileText, 
  Mail, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Award,
  Sparkles,
  Layers,
  Brain,
  FolderGit2
} from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
        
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
          className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] bg-black border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          
          {/* Header Toolbar */}
          <div className="px-4 sm:px-6 py-3.5 bg-black border-b border-white/10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-white font-mono text-xs sm:text-sm font-semibold overflow-hidden">
              <FileText className="w-4 h-4 text-[#ef233c] shrink-0" />
              <span className="truncate">Resume Preview - Mithun S.pdf</span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-300 hover:bg-red-500/20 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#ef233c]" />
                <span className="hidden sm:inline">Print / Save PDF</span>
                <span className="sm:hidden">PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body Resume Sheet */}
          <div className="p-4 sm:p-8 overflow-y-auto space-y-6 sm:space-y-8 bg-black text-zinc-200 print:bg-white print:text-black font-sans">
            
            {/* Header */}
            <div className="border-b border-white/10 pb-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-manrope text-white tracking-tight">MITHUN S</h1>
                  <p className="text-[#ef233c] font-mono text-xs sm:text-sm font-semibold mt-0.5">Software Developer & AI Engineer</p>
                </div>
                <div className="flex flex-col gap-1 text-xs font-mono text-zinc-400 sm:text-right">
                  <span className="flex items-center gap-1 sm:justify-end">
                    <Mail className="w-3.5 h-3.5 text-[#ef233c]" /> smithun.pillai@gmail.com
                  </span>
                  <span className="flex items-center gap-1 sm:justify-end">
                    <MapPin className="w-3.5 h-3.5 text-[#ef233c]" /> Krishnagiri, Tamil Nadu, India • +91 7825078736
                  </span>
                  <span className="flex items-center gap-2 sm:justify-end pt-1">
                    <a href="https://github.com/Mithun-png" target="_blank" rel="noreferrer" className="text-red-300 underline">GitHub</a>
                    <span>•</span>
                    <a href="https://linkedin.com/in/s-mithun" target="_blank" rel="noreferrer" className="text-red-300 underline">LinkedIn</a>
                    <span>•</span>
                    <a href="https://multi-document-rag-system-with-sour.vercel.app" target="_blank" rel="noreferrer" className="text-red-300 underline">DocuRAG Live</a>
                  </span>
                </div>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold text-[#ef233c] uppercase tracking-wider flex items-center gap-2">
                <Code className="w-4 h-4" /> Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
                ECE graduate who made the switch to software development through internships and practical projects, not just classroom learning. Built full-stack and AI applications using JavaScript, React.js, Node.js, and Python, integrating RESTful APIs and third-party services including Google Gemini, Pinecone, Tesseract OCR, and Deepgram. Most recently built an enterprise-ready Multi-Document RAG system with page-level source citations (FastAPI, Pinecone, React, TypeScript) and an AI Multi-Marketplace price intelligence assistant. Familiar with the full SDLC, works well in Agile teams, and writes clean, maintainable, tested code.
              </p>
            </div>

            {/* Featured Projects */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold text-[#ef233c] uppercase tracking-wider flex items-center gap-2">
                <FolderGit2 className="w-4 h-4" /> Featured Projects
              </h2>

              <div className="space-y-3.5">
                {/* DocuRAG */}
                <div className="p-4 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold font-manrope text-white">DocuRAG — Multi-Document RAG System with Source Citations</h3>
                      <p className="text-xs font-mono text-red-300">Live: multi-document-rag-system-with-sour.vercel.app</p>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">
                      FastAPI • Pinecone • Gemini • React • TypeScript
                    </span>
                  </div>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside pt-1 font-light">
                    <li>Designed and built a production-ready Retrieval-Augmented Generation system from scratch using FastAPI and Google Gemini, letting users upload documents across formats (PDF, DOCX, TXT, Markdown) with answers generated strictly from retrieved content, backed by a dual vector store setup on Pinecone and local storage.</li>
                    <li>Solved the hallucination problem common in RAG systems by writing a strict grounding prompt forcing Gemini to answer only from retrieved chunks, then built a page-level citation system with React, TypeScript, and Tailwind CSS, linking every answer to its exact document, page, and excerpt via a source-inspector panel showing relevance scores.</li>
                  </ul>
                </div>

                {/* OmniShop AI */}
                <div className="p-4 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold font-manrope text-white">OmniShop AI — Multi-Marketplace Recommendation & Price Intelligence</h3>
                      <p className="text-xs font-mono text-red-300">GitHub: github.com/Mithun-png/Multi_MarketPlace-AI</p>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">
                      FastAPI • Python • Gemini AI • APScheduler • RAG
                    </span>
                  </div>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside pt-1 font-light">
                    <li>Architected an AI-powered shopping assistant and price intelligence platform extracting natural language user intent and unifying Amazon & Flipkart listings.</li>
                    <li>Implemented a Value-for-Money 0-100 scoring model, grounded Gemini AI recommendations, and an APScheduler daily price drop tracking engine with SQLite history.</li>
                  </ul>
                </div>

                {/* MediCheck */}
                <div className="p-4 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold font-manrope text-white">MediCheck — Full Stack OCR-Based Medicine Identification</h3>
                      <p className="text-xs font-mono text-red-300">Live: medi-check-sable.vercel.app</p>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">
                      React.js • Node.js • Tesseract OCR • REST APIs
                    </span>
                  </div>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside pt-1 font-light">
                    <li>Healthcare web application integrating Tesseract OCR to extract text from medicine labels and prescriptions in real-time, and image-based pill detection logic.</li>
                    <li>Developed the entire front-end of the application including UI components, layout and user interaction flows cleanly consuming backend API responses.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Internship Experience */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold text-[#ef233c] uppercase tracking-wider flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Professional Experience
              </h2>

              <div className="space-y-3.5">
                <div className="p-4 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold font-manrope text-white">Full Stack Developer Intern</h3>
                      <p className="text-xs font-mono text-red-300">Maiyyam Knowledge and Careers Pvt Ltd • Coimbatore, India</p>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5 mt-1 sm:mt-0">
                      Jun 2024 - Aug 2024
                    </span>
                  </div>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside pt-1 font-light">
                    <li>Worked as part of a development team to develop full stack web applications using React.js and Node.js. Actively participated in RESTful API integration for real-time communication between client and server in 3+ projects delivered in Agile sprint cycles under senior developer supervision.</li>
                    <li>Contributed to application performance improvements by implementing React Hooks based state management to reduce unnecessary re-renders, collaborated with team members through regular code reviews, feature discussions, and Git based version control workflows on GitHub.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold font-manrope text-white">Frontend Developer Intern</h3>
                      <p className="text-xs font-mono text-red-300">Code Infinite • Coimbatore, India</p>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5 mt-1 sm:mt-0">
                      Jan 2023 - Jun 2023
                    </span>
                  </div>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside pt-1 font-light">
                    <li>Built a responsive e-commerce web application using HTML5, CSS3 and JavaScript, and applied core frontend skills in layout, cross-browser styling and DOM manipulation – skills that directly supported growth into component-based React development in subsequent roles.</li>
                    <li>Worked with the design team to translate UI wireframes into a clean, maintainable interface, prioritizing page load performance, consistent visual structure, and writing readable code following standard frontend development practices.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-[#ef233c] uppercase tracking-wider flex items-center gap-2">
                <Brain className="w-4 h-4" /> Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-black border border-white/10">
                  <strong className="text-white">AI / ML & GenAI:</strong>
                  <p className="text-red-300 mt-1">LangChain, LangGraph, RAG (Retrieval-Augmented Generation), AI Agents, LLM Integration, Google Gemini API, Prompt Engineering</p>
                </div>
                <div className="p-3 rounded-xl bg-black border border-white/10">
                  <strong className="text-white">Data Science & Languages:</strong>
                  <p className="text-red-200 mt-1">Python, NumPy, Pandas, JavaScript (ES6+), TypeScript, HTML5, CSS3</p>
                </div>
                <div className="p-3 rounded-xl bg-black border border-white/10">
                  <strong className="text-white">Frontend & UI:</strong>
                  <p className="text-zinc-300 mt-1">React.js, Tailwind CSS, Component Architecture, State Management, Responsive Design</p>
                </div>
                <div className="p-3 rounded-xl bg-black border border-white/10">
                  <strong className="text-white">Backend, Databases & Cloud:</strong>
                  <p className="text-zinc-300 mt-1">FastAPI, Node.js, Express.js, Streamlit, MySQL, Pinecone Vector DB, REST APIs, Git, Azure AI Fundamentals</p>
                </div>
              </div>
            </div>

            {/* Certifications Section */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-[#ef233c] uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4" /> Certifications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-black border border-white/10">
                  <strong className="text-white">Azure AI Fundamentals</strong>
                  <p className="text-[#ef233c] font-semibold mt-0.5">Microsoft (Certified)</p>
                </div>
                <div className="p-3 rounded-xl bg-black border border-white/10">
                  <strong className="text-white">Cloud Computing</strong>
                  <p className="text-red-300 font-semibold mt-0.5">NPTEL</p>
                </div>
                <div className="p-3 rounded-xl bg-black border border-white/10">
                  <strong className="text-white">Python Programming</strong>
                  <p className="text-red-300 font-semibold mt-0.5">PrepInsta</p>
                </div>
                <div className="p-3 rounded-xl bg-black border border-white/10">
                  <strong className="text-white">Full Stack Development</strong>
                  <p className="text-red-300 font-semibold mt-0.5">Maiyyam Knowledge & Careers</p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-[#ef233c] uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Education
              </h2>
              <div className="p-4 rounded-xl bg-black border border-white/10 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                <div>
                  <h3 className="text-xs sm:text-sm font-bold font-manrope text-white">B.E. in Electronics and Communication Engineering</h3>
                  <p className="text-xs font-mono text-zinc-400">SNS College of Technology, Coimbatore • CGPA: 8.09 / 10</p>
                </div>
                <span className="text-xs font-mono text-[#ef233c] font-semibold">Aug 2022 - May 2026</span>
              </div>
            </div>

          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}


