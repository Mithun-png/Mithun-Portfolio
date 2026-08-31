import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, Building2, CheckCircle2 } from 'lucide-react';

export default function Experience() {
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
        'Architected advanced AI applications including DocuRAG (Multi-Doc RAG system with source citations), OmniShop AI (Marketplace Intelligence), and MediCheck.',
        'Active participant in technical hackathons, AI coding workshops, and software symposiums.'
      ],
      skills: ['RAG Architecture', 'LangChain', 'FastAPI', 'Python', 'React.js', 'Pinecone', 'MySQL']
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-black/40 border-t border-b border-white/5">
      
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
            <Briefcase className="w-3.5 h-3.5 text-[#ef233c]" />
            <span>Career Journey & Education</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-manrope text-white tracking-tight">
            About & <span className="text-gradient-primary">Experience</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
            Hands-on internship experience building modern frontend interfaces and full-stack applications, backed by strong engineering fundamentals.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Red Noir Gradient Timeline Line */}
          <div className="hidden sm:block absolute left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#ef233c] via-red-500/40 to-white/10" />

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
                
                {/* Milestone Node */}
                <div className="hidden sm:flex absolute left-4 top-1.5 -translate-x-1/2 w-9 h-9 rounded-full bg-black border border-red-500/60 text-[#ef233c] items-center justify-center group-hover:scale-110 group-hover:bg-red-950/40 group-hover:shadow-[0_0_15px_rgba(239,35,60,0.5)] transition-all duration-300 z-10">
                  {exp.category === 'education' ? (
                    <GraduationCap className="w-4 h-4 text-red-300" />
                  ) : (
                    <Briefcase className="w-4 h-4 text-[#ef233c]" />
                  )}
                </div>

                <div className="glass-card rounded-2xl p-6 sm:p-8 transition-all duration-300 border border-white/10 hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,35,60,0.18)]">
                  
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="inline-block px-2.5 py-1 mb-2 rounded-full text-xs font-mono font-semibold bg-red-500/10 text-red-300 border border-red-500/30">
                        {exp.type}
                      </span>
                      <h3 className="text-xl font-bold font-manrope text-white group-hover:text-red-100 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-zinc-400 text-xs sm:text-sm font-mono mt-1">
                        <span className="flex items-center gap-1 text-zinc-200 font-semibold">
                          <Building2 className="w-3.5 h-3.5 text-[#ef233c]" />
                          {exp.company}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/5 text-xs font-mono text-zinc-300">
                      <Calendar className="w-3.5 h-3.5 text-[#ef233c]" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-6 text-sm text-zinc-300 font-light">
                    {exp.highlights.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#ef233c]" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
                    <span className="text-xs font-mono text-zinc-500 mr-1">Technologies:</span>
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/60 border border-white/5 text-zinc-300 hover:border-red-500/40 hover:text-white transition-colors"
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

