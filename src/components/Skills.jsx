import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Server, Database, Cpu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Skills() {
  const { isPurple } = useTheme();

  const accentColor = isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]';

  const skillCategories = [
    {
      title: 'Languages & Core',
      icon: Code,
      borderColor: isPurple ? 'group-hover:border-purple-400' : 'group-hover:border-green-400',
      skills: [
        { name: 'JavaScript (ES6+)', level: 'Advanced', highlight: true, tag: 'JS' },
        { name: 'Python', level: 'Intermediate', highlight: true, tag: 'PY' },
        { name: 'HTML5', level: 'Advanced', highlight: false, tag: 'HTML' },
        { name: 'CSS3', level: 'Advanced', highlight: false, tag: 'CSS' },
      ]
    },
    {
      title: 'Frontend Development',
      icon: Layout,
      borderColor: isPurple ? 'group-hover:border-fuchsia-400' : 'group-hover:border-emerald-400',
      skills: [
        { name: 'React.js', level: 'Advanced', highlight: true, tag: 'REACT' },
        { name: 'Responsive Design', level: 'Advanced', highlight: false, tag: 'UI' },
        { name: 'Component Architecture', level: 'Advanced', highlight: false, tag: 'ARCH' },
        { name: 'State Management', level: 'Intermediate', highlight: false, tag: 'STATE' },
      ]
    },
    {
      title: 'Backend & Frameworks',
      icon: Server,
      borderColor: isPurple ? 'group-hover:border-purple-400' : 'group-hover:border-green-400',
      skills: [
        { name: 'Node.js', level: 'Intermediate', highlight: true, tag: 'NODE' },
        { name: 'Express.js', level: 'Intermediate', highlight: false, tag: 'EX' },
        { name: 'FastAPI', level: 'Intermediate', highlight: true, tag: 'FAST' },
        { name: 'Streamlit', level: 'Intermediate', highlight: true, tag: 'ST' },
        { name: 'RESTful APIs', level: 'Advanced', highlight: false, tag: 'API' },
      ]
    },
    {
      title: 'Databases & Tools',
      icon: Database,
      borderColor: isPurple ? 'group-hover:border-indigo-400' : 'group-hover:border-emerald-400',
      skills: [
        { name: 'MySQL', level: 'Intermediate', highlight: true, tag: 'SQL' },
        { name: 'Postman', level: 'Advanced', highlight: false, tag: 'PM' },
        { name: 'Git', level: 'Advanced', highlight: false, tag: 'GIT' },
        { name: 'GitHub', level: 'Advanced', highlight: false, tag: 'GH' },
        { name: 'Azure AI Fundamentals', level: 'Certified', highlight: true, tag: 'AZURE' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono transition-colors duration-500 ${
            isPurple ? 'text-purple-300' : 'text-green-300'
          }`}>
            <Cpu className={`w-3.5 h-3.5 ${accentColor}`} />
            <span>Technical Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tech Stack & <span className="text-gradient-primary">Skills</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Core tech stack & software tools I use to build modern, responsive, and robust digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`glass-card rounded-2xl p-6 sm:p-8 relative group transition-all duration-300 ${
                  isPurple ? 'hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]' : 'hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]'
                }`}
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800/80">
                  <div className={`w-11 h-11 rounded-xl bg-slate-900 border border-slate-700/80 ${category.borderColor} flex items-center justify-center ${accentColor} shadow-sm group-hover:scale-105 transition-all duration-300`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-lg font-bold text-white transition-colors ${
                      isPurple ? 'group-hover:text-purple-300' : 'group-hover:text-green-300'
                    }`}>
                      {category.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-400">
                      {category.skills.length} core technologies
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.03 }}
                      className={`p-3 rounded-xl bg-slate-900/90 border transition-all duration-200 flex items-center justify-between gap-2 ${
                        skill.highlight
                          ? isPurple
                            ? 'border-purple-500/40 bg-slate-900/95 shadow-[0_0_15px_rgba(168,85,247,0.1)] hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                            : 'border-green-500/40 bg-slate-900/95 shadow-[0_0_15px_rgba(34,197,94,0.1)] hover:border-green-400 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]'
                          : 'border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${
                          skill.highlight 
                            ? isPurple 
                              ? 'bg-[#c084fc] shadow-[0_0_6px_#c084fc]' 
                              : 'bg-[#00ff66] shadow-[0_0_6px_#00ff66]' 
                            : 'bg-slate-600'
                        }`} />
                        <span className="text-sm font-semibold text-slate-200 truncate group-hover:text-white">
                          {skill.name}
                        </span>
                      </div>

                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${
                        skill.highlight 
                          ? isPurple 
                            ? 'bg-purple-500/10 text-purple-300 border-purple-500/30' 
                            : 'bg-green-500/10 text-green-300 border-green-500/30' 
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}>
                        {skill.tag}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
