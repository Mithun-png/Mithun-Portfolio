import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Layout, 
  Server, 
  Database, 
  Cpu, 
  Sparkles, 
  Brain, 
  Bot, 
  Binary, 
  Layers 
} from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'AI, GenAI & Agentic Systems',
      icon: Brain,
      badge: 'Specialized',
      skills: [
        { name: 'LangChain', level: 'Advanced', highlight: true, tag: 'LC' },
        { name: 'LangGraph', level: 'Advanced', highlight: true, tag: 'GRAPH' },
        { name: 'RAG Architecture', level: 'Advanced', highlight: true, tag: 'RAG' },
        { name: 'AI Agents & Workflows', level: 'Advanced', highlight: true, tag: 'AGENTS' },
        { name: 'LLM Integration', level: 'Advanced', highlight: true, tag: 'LLM' },
        { name: 'Google Gemini API', level: 'Advanced', highlight: true, tag: 'GEMINI' },
        { name: 'Vector Embeddings', level: 'Intermediate', highlight: false, tag: 'VEC' },
        { name: 'Prompt Engineering', level: 'Advanced', highlight: false, tag: 'PROMPT' },
      ]
    },
    {
      title: 'Data Science & Python ML',
      icon: Binary,
      badge: 'Core ML',
      skills: [
        { name: 'NumPy', level: 'Advanced', highlight: true, tag: 'NUMPY' },
        { name: 'Pandas', level: 'Advanced', highlight: true, tag: 'PANDAS' },
        { name: 'Python (ES6+ Data)', level: 'Advanced', highlight: true, tag: 'PY' },
        { name: 'Data Preprocessing', level: 'Intermediate', highlight: false, tag: 'ETL' },
        { name: 'Cosine Similarity', level: 'Intermediate', highlight: false, tag: 'SIM' },
        { name: 'Evaluation & Benchmarks', level: 'Intermediate', highlight: false, tag: 'EVAL' },
      ]
    },
    {
      title: 'Frontend Engineering',
      icon: Layout,
      badge: 'Modern UI',
      skills: [
        { name: 'React.js (18+)', level: 'Advanced', highlight: true, tag: 'REACT' },
        { name: 'TypeScript', level: 'Intermediate', highlight: true, tag: 'TS' },
        { name: 'Tailwind CSS', level: 'Advanced', highlight: true, tag: 'TW' },
        { name: 'Component Architecture', level: 'Advanced', highlight: false, tag: 'ARCH' },
        { name: 'Responsive Design', level: 'Advanced', highlight: false, tag: 'UI' },
        { name: 'State Management (Hooks)', level: 'Advanced', highlight: false, tag: 'STATE' },
      ]
    },
    {
      title: 'Backend & API Engineering',
      icon: Server,
      badge: 'High Scale',
      skills: [
        { name: 'FastAPI', level: 'Advanced', highlight: true, tag: 'FAST' },
        { name: 'Node.js', level: 'Intermediate', highlight: true, tag: 'NODE' },
        { name: 'Express.js', level: 'Intermediate', highlight: false, tag: 'EX' },
        { name: 'RESTful API Design', level: 'Advanced', highlight: true, tag: 'REST' },
        { name: 'Streamlit', level: 'Intermediate', highlight: true, tag: 'ST' },
        { name: 'Asynchronous Workflows', level: 'Intermediate', highlight: false, tag: 'ASYNC' },
      ]
    },
    {
      title: 'Databases, Vector Stores & Tools',
      icon: Database,
      badge: 'Infra & Cloud',
      skills: [
        { name: 'Pinecone Vector DB', level: 'Advanced', highlight: true, tag: 'PINECONE' },
        { name: 'MySQL', level: 'Intermediate', highlight: true, tag: 'SQL' },
        { name: 'Postman API Testing', level: 'Advanced', highlight: false, tag: 'PM' },
        { name: 'Git & GitHub Workflows', level: 'Advanced', highlight: true, tag: 'GIT' },
        { name: 'Azure AI Fundamentals', level: 'Certified', highlight: true, tag: 'AZURE' },
        { name: 'APScheduler & CRON', level: 'Intermediate', highlight: false, tag: 'CRON' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-600/5 blur-[200px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-[#ef233c]" />
            <span>Technical Arsenal & Tooling</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-manrope text-white tracking-tight">
            Core <span className="text-gradient-primary">Tech Stack & AI Skills</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
            Specialized in building end-to-end AI applications, Retrieval-Augmented Generation (RAG) systems, agentic workflows, and robust full-stack web platforms.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`glass-card rounded-2xl p-6 relative group transition-all duration-300 flex flex-col justify-between border border-white/10 hover:border-red-500/40 hover:shadow-[0_0_35px_rgba(239,35,60,0.18)] ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-[#ef233c] shadow-sm group-hover:scale-105 transition-all duration-300 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold font-manrope text-white group-hover:text-red-100 transition-colors">
                          {category.title}
                        </h3>
                        <span className="text-xs font-mono text-zinc-400">
                          {category.skills.length} core technologies
                        </span>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-red-500/10 border border-red-500/30 text-red-300 shrink-0">
                      {category.badge}
                    </span>
                  </div>

                  {/* Skills Pills / Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.02 }}
                        className={`p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-2 ${
                          skill.highlight
                            ? 'border-red-500/40 bg-black/80 shadow-[0_0_12px_rgba(239,35,60,0.12)] hover:border-red-400 hover:shadow-[0_0_18px_rgba(239,35,60,0.3)]'
                            : 'border-white/5 bg-black/50 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-2 overflow-hidden">
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            skill.highlight 
                              ? 'bg-[#ef233c] shadow-[0_0_6px_#ef233c]' 
                              : 'bg-zinc-600'
                          }`} />
                          <span className="text-xs font-semibold text-zinc-200 truncate group-hover:text-white">
                            {skill.name}
                          </span>
                        </div>

                        <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${
                          skill.highlight 
                            ? 'bg-red-500/10 text-red-300 border-red-500/30' 
                            : 'bg-white/5 text-zinc-400 border-white/5'
                        }`}>
                          {skill.tag}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Footer Micro Tag */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>Proficiency</span>
                  <span className="text-[#ef233c] font-medium">Production Ready</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}


