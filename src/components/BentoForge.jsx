import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Server, Database, Sparkles, Cpu, Layers } from 'lucide-react';

export default function BentoForge() {
  const skillGroups = [
    {
      title: 'AI, GenAI & Agents',
      icon: Cpu,
      skills: [
        { name: 'LangChain', tag: 'LC', highlight: true },
        { name: 'LangGraph', tag: 'GRAPH', highlight: true },
        { name: 'RAG Systems', tag: 'RAG', highlight: true },
        { name: 'AI Agents', tag: 'AGENTS', highlight: true },
        { name: 'LLM Prompting', tag: 'LLM', highlight: true },
        { name: 'Gemini AI', tag: 'GEMINI', highlight: true },
      ]
    },
    {
      title: 'Data Science & Languages',
      icon: Code,
      skills: [
        { name: 'NumPy', tag: 'NUMPY', highlight: true },
        { name: 'Pandas', tag: 'PANDAS', highlight: true },
        { name: 'Python', tag: 'PYTHON', highlight: true },
        { name: 'JavaScript', tag: 'JS', highlight: true },
        { name: 'TypeScript', tag: 'TS', highlight: true },
        { name: 'HTML5/CSS3', tag: 'CSS', highlight: false },
      ]
    },
    {
      title: 'Frontend Frameworks',
      icon: Layout,
      skills: [
        { name: 'React.js', tag: 'REACT', highlight: true },
        { name: 'Tailwind CSS', tag: 'TW', highlight: true },
        { name: 'Responsive Design', tag: 'UI/UX', highlight: false },
        { name: 'Component Architecture', tag: 'ARCH', highlight: false },
        { name: 'State Management', tag: 'STATE', highlight: false },
      ]
    },
    {
      title: 'Backend, Vector DBs & Tools',
      icon: Server,
      skills: [
        { name: 'FastAPI', tag: 'FASTAPI', highlight: true },
        { name: 'Node.js', tag: 'NODE', highlight: true },
        { name: 'Pinecone Vector DB', tag: 'PINECONE', highlight: true },
        { name: 'MySQL', tag: 'MYSQL', highlight: true },
        { name: 'RESTful APIs', tag: 'REST', highlight: true },
        { name: 'Git & GitHub', tag: 'GIT', highlight: false },
      ]
    }
  ];

  return (
    <section id="forge" className="py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">// TECHNICAL FORGE</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-1">
            Core <span className="text-gradient-cyan">Capabilities & Stack</span>
          </h2>
        </div>

        {/* 4 Category Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bento-card p-6 space-y-6 group transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-slate-800/80">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400/60 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {group.title}
                    </h3>
                    <span className="text-[11px] font-mono text-slate-400">
                      {group.skills.length} core technologies
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {group.skills.map(s => (
                    <motion.div
                      key={s.name}
                      whileHover={{ scale: 1.02 }}
                      className={`p-3 rounded-xl bg-slate-950/80 border transition-all flex items-center justify-between gap-2 ${
                        s.highlight 
                          ? 'border-cyan-500/40 shadow-[0_0_12px_rgba(34,211,238,0.08)] hover:border-cyan-400' 
                          : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${s.highlight ? 'bg-cyan-400 shadow-[0_0_6px_#22d3ee]' : 'bg-slate-600'}`}></span>
                        <span className="text-xs font-semibold text-slate-200 truncate">{s.name}</span>
                      </div>

                      <span className="bento-pill px-2 py-0.5 rounded text-[10px] text-cyan-300 shrink-0">
                        {s.tag}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Primary Stack Badge Bar */}
        <div className="mt-8 p-6 bento-card border border-slate-800 text-center space-y-3">
          <span className="text-xs font-mono text-slate-400 block">KEY TECHNOLOGIES:</span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['Python', 'FastAPI', 'Streamlit', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'JavaScript', 'HTML5/CSS3', 'Git/GitHub', 'Postman', 'Azure AI'].map(t => (
              <span key={t} className="bento-pill px-3.5 py-1.5 rounded-lg text-xs text-cyan-300 border-cyan-500/30 hover:border-cyan-400 transition-colors">
                {t}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
