import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, Building2, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Experience() {
  const { isPurple } = useTheme();

  const accentColor = isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]';

  const experiences = [
    {
      id: 1,
      role: 'Full Stack Developer Intern',
      company: 'Maiyyam Knowledge and Careers Pvt Ltd',
      period: 'Jun 2024 - Aug 2024',
      type: 'Internship',
      category: 'work',
      location: 'Coimbatore, India',
      highlights: [
        'Designed & developed end-to-end full-stack web applications with React frontend and REST API backends.',
        'Engineered responsive user interfaces, dynamic dashboards, and component architectures with state management.',
        'Collaborated on database design using MySQL and implemented clean API integrations.'
      ],
      skills: ['React.js', 'Node.js', 'Express', 'MySQL', 'REST APIs', 'Tailwind CSS']
    },
    {
      id: 2,
      role: 'Frontend Developer Intern',
      company: 'Code Infinite',
      period: 'Jan 2023 - Jun 2023',
      type: 'Internship',
      category: 'work',
      location: 'Coimbatore, India',
      highlights: [
        'Built modular, reusable React components adhering to clean code standards and mobile-first design principles.',
        'Optimized site rendering performance, page load times, and cross-browser responsiveness.',
        'Worked closely with design teams to translate UI wireframes into clean interactive UI.'
      ],
      skills: ['React.js', 'JavaScript (ES6+)', 'HTML5/CSS3', 'Component Architecture', 'Git']
    },
    {
      id: 3,
      role: 'B.E. Electronics & Communication Engineering',
      company: 'SNS College of Technology',
      period: '2022 - 2026',
      type: 'Education',
      category: 'education',
      location: 'Coimbatore, Tamil Nadu',
      highlights: [
        'Focus on Core Computer Science Fundamentals, Embedded Software, and Web Engineering.',
        'Developed multiple full-stack and AI projects including MediCheck and Voice-to-Text Desktop tools.',
        'Active participant in technical hackathons, coding workshops, and software symposiums.'
      ],
      skills: ['Data Structures', 'Python', 'C/C++', 'Web Development', 'AI Integration']
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/70 border-t border-b border-slate-900">
      
      <div className={`absolute top-1/2 left-0 w-72 h-72 blur-[120px] rounded-full pointer-events-none transition-colors duration-500 ${
        isPurple ? 'bg-purple-500/5' : 'bg-green-500/5'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono transition-colors duration-500 ${
            isPurple ? 'text-purple-300' : 'text-green-300'
          }`}>
            <Briefcase className={`w-3.5 h-3.5 ${accentColor}`} />
            <span>Career Journey & Education</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About & <span className="text-gradient-primary">Experience</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Hands-on internship experience building modern frontend interfaces and full-stack applications, backed by strong engineering fundamentals.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          
          <div className={`hidden sm:block absolute left-8 top-4 bottom-4 w-0.5 transition-colors duration-500 ${
            isPurple
              ? 'bg-gradient-to-b from-[#c084fc] via-purple-500/40 to-slate-800'
              : 'bg-gradient-to-b from-[#00ff66] via-green-500/40 to-slate-800'
          }`} />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-0 sm:pl-20 group"
              >
                
                <div className={`hidden sm:flex absolute left-4 top-1.5 -translate-x-1/2 w-9 h-9 rounded-full bg-slate-900 border items-center justify-center group-hover:scale-110 group-hover:bg-slate-800 transition-all duration-300 z-10 ${
                  isPurple
                    ? 'border-purple-500/60 text-[#c084fc] group-hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                    : 'border-green-500/60 text-[#00ff66] group-hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]'
                }`}>
                  {exp.category === 'education' ? (
                    <GraduationCap className={`w-4 h-4 ${isPurple ? 'text-fuchsia-300' : 'text-emerald-300'}`} />
                  ) : (
                    <Briefcase className={`w-4 h-4 ${isPurple ? 'text-purple-300' : 'text-green-300'}`} />
                  )}
                </div>

                <div className={`glass-card rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
                  isPurple
                    ? 'group-hover:border-purple-500/50 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]'
                    : 'group-hover:border-green-500/50 group-hover:shadow-[0_0_25px_rgba(34,197,94,0.15)]'
                }`}>
                  
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <span className={`inline-block px-2.5 py-1 mb-2 rounded text-xs font-mono font-semibold border ${
                        isPurple ? 'bg-purple-500/10 text-purple-300 border-purple-500/30' : 'bg-green-500/10 text-green-300 border-green-500/30'
                      }`}>
                        {exp.type}
                      </span>
                      <h3 className={`text-xl font-bold text-white transition-colors ${
                        isPurple ? 'group-hover:text-purple-300' : 'group-hover:text-green-300'
                      }`}>
                        {exp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-slate-400 text-xs sm:text-sm font-mono mt-1">
                        <span className="flex items-center gap-1 text-slate-200 font-semibold">
                          <Building2 className={`w-3.5 h-3.5 ${accentColor}`} />
                          {exp.company}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono ${
                      isPurple ? 'text-purple-300' : 'text-green-300'
                    }`}>
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-6 text-sm text-slate-300">
                    {exp.highlights.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${accentColor}`} />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-800/80">
                    <span className="text-xs font-mono text-slate-500 mr-1">Technologies:</span>
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300 transition-colors ${
                          isPurple ? 'hover:text-purple-300 hover:border-purple-500/40' : 'hover:text-green-300 hover:border-green-500/40'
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

      </div>
    </section>
  );
}
