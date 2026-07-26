import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, MapPin, CheckCircle2, Sparkles, Code2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Internships() {
  const { isPurple } = useTheme();

  const accentColor = isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]';

  const internships = [
    {
      id: 'maiyyam-internship',
      role: 'Full Stack Developer Intern',
      company: 'Maiyyam Knowledge and Careers Pvt Ltd',
      location: 'Coimbatore, India',
      period: 'Jun 2024 – Aug 2024',
      badge: 'Full-Time Internship',
      glowColor: isPurple
        ? 'hover:border-purple-400 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]'
        : 'hover:border-green-400 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]',
      iconBg: isPurple ? 'bg-purple-500/10 border-purple-500/30 text-[#c084fc]' : 'bg-green-500/10 border-green-500/30 text-[#00ff66]',
      highlights: [
        'Worked as part of a development team to develop full stack web applications using React.js and Node.js. Actively participated in RESTful API integration for real-time communication between client and server in 3+ projects delivered in Agile sprint cycles under senior developer supervision.',
        'Contributed to application performance improvements by implementing React Hooks based state management to reduce unnecessary re-renders, collaborated with team members through regular code reviews, feature discussions, and Git based version control workflows on GitHub.'
      ],
      skills: ['React.js', 'Node.js', 'Express.js', 'RESTful APIs', 'React Hooks', 'Agile/Scrum', 'Git & GitHub']
    },
    {
      id: 'code-infinite-internship',
      role: 'Frontend Developer Intern',
      company: 'Code Infinite',
      location: 'Coimbatore, India',
      period: 'Jan 2023 – Jun 2023',
      badge: 'Frontend Internship',
      glowColor: isPurple
        ? 'hover:border-fuchsia-400 hover:shadow-[0_0_30px_rgba(232,121,249,0.25)]'
        : 'hover:border-emerald-400 hover:shadow-[0_0_30px_rgba(52,211,153,0.25)]',
      iconBg: isPurple ? 'bg-fuchsia-400/10 border-fuchsia-400/30 text-fuchsia-400' : 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400',
      highlights: [
        'Built a responsive e-commerce web application using HTML5, CSS3 and JavaScript, and applied core frontend skills in layout, cross-browser styling and DOM manipulation – skills that directly supported growth into component-based React development in subsequent roles.',
        'Worked with the design team to translate UI wireframes into a clean, maintainable interface, prioritizing page load performance, consistent visual structure, and writing readable code following standard frontend development practices.'
      ],
      skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'DOM Manipulation', 'Responsive Web Design', 'UI Wireframes', 'Cross-Browser Styling']
    }
  ];

  return (
    <section id="internships" className="py-24 relative overflow-hidden bg-slate-950/80 border-t border-b border-slate-900">
      
      {/* Background ambient lighting */}
      <div className={`absolute top-1/3 right-10 w-96 h-96 blur-[160px] rounded-full pointer-events-none transition-colors duration-500 ${
        isPurple ? 'bg-purple-500/5' : 'bg-green-500/5'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono transition-colors duration-500 ${
            isPurple ? 'text-purple-300' : 'text-green-300'
          }`}>
            <Briefcase className={`w-3.5 h-3.5 ${accentColor}`} />
            <span>Professional Experience</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Software Development <span className="text-gradient-primary">Internships</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Real-world industry internships building full-stack web applications, REST APIs, and responsive frontend user interfaces.
          </p>
        </div>

        {/* Internship Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {internships.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative group transition-all duration-300 border border-slate-800/90 ${item.glowColor}`}
            >
              
              <div className="space-y-6">
                
                {/* Header Info */}
                <div className="space-y-3 pb-4 border-b border-slate-800/80">
                  
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-900 border flex items-center gap-1.5 ${
                      isPurple ? 'text-purple-300 border-purple-500/30' : 'text-green-300 border-green-500/30'
                    }`}>
                      <Sparkles className={`w-3 h-3 ${accentColor}`} />
                      {item.badge}
                    </span>

                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300">
                      <Calendar className={`w-3.5 h-3.5 ${accentColor}`} />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center font-bold shrink-0 ${item.iconBg}`}>
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold text-white transition-colors ${
                        isPurple ? 'group-hover:text-purple-300' : 'group-hover:text-green-300'
                      }`}>
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-slate-300 mt-0.5">
                        {item.company}
                      </p>
                      <p className="text-xs font-mono text-slate-400 flex items-center gap-1 mt-1">
                        <MapPin className={`w-3 h-3 ${accentColor}`} />
                        <span>{item.location}</span>
                      </p>
                    </div>
                  </div>

                </div>

                {/* Resume Highlights Bullet Points */}
                <ul className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${accentColor}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Skills Footer */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Code2 className={`w-3.5 h-3.5 ${accentColor}`} />
                  <span>Technologies & Practices Used:</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 text-slate-300 border border-slate-800 transition-colors ${
                        isPurple ? 'group-hover:border-purple-500/30' : 'group-hover:border-green-500/30'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
