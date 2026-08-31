import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, Building2, CheckCircle2, Award, ShieldCheck, Sparkles } from 'lucide-react';

export default function BentoCredentials() {
  const experiences = [
    {
      role: 'Full Stack Developer Intern',
      company: 'Maiyyam Knowledge and Careers Pvt Ltd',
      period: 'Jun 2024 - Aug 2024',
      type: 'Internship',
      location: 'Tamil Nadu, India',
      highlights: [
        'Designed & developed end-to-end full-stack web applications with React frontend and REST API backends.',
        'Engineered responsive user interfaces, dynamic dashboards, and component architectures.',
        'Collaborated on database design using MySQL and implemented clean API integrations.'
      ],
      skills: ['React.js', 'Node.js', 'Express', 'MySQL', 'REST APIs', 'Tailwind CSS']
    },
    {
      role: 'Frontend Developer Intern',
      company: 'Code Infinite',
      period: 'Jan 2023 - Jun 2023',
      type: 'Internship',
      location: 'India',
      highlights: [
        'Built modular, reusable React components adhering to clean code standards and mobile-first design.',
        'Optimized site rendering performance, page load times, and cross-browser responsiveness.',
        'Worked closely with design teams to translate Figma specs into clean interactive UI.'
      ],
      skills: ['React.js', 'JavaScript (ES6+)', 'HTML5/CSS3', 'Component Architecture', 'Git']
    },
    {
      role: 'B.E. Electronics & Communication Engineering',
      company: 'SNS College of Technology',
      period: '2022 - 2026',
      type: 'Education',
      location: 'Coimbatore, Tamil Nadu',
      highlights: [
        'Focus on Core Computer Science Fundamentals, Embedded Systems, and Web Engineering.',
        'Architected advanced AI applications including DocuRAG (Multi-Doc RAG system with source citations), OmniShop AI, and MediCheck.',
        'Active participant in technical hackathons, coding workshops, and AI symposiums.'
      ],
      skills: ['RAG Architecture', 'LangChain', 'FastAPI', 'Python', 'React.js', 'Pinecone', 'MySQL']
    }
  ];

  const certifications = [
    {
      title: 'Azure AI Fundamentals',
      issuer: 'Microsoft',
      badge: 'Certified',
      desc: 'Foundational knowledge of machine learning and artificial intelligence concepts on Microsoft Azure.'
    },
    {
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      badge: 'Completed',
      desc: 'Certification covering cloud architecture, distributed systems, and virtualization.'
    },
    {
      title: 'Full Stack Development',
      issuer: 'Maiyyam Knowledge & Careers',
      badge: 'Certified',
      desc: 'Hands-on practical certification in building React UIs, Node REST APIs, and MySQL databases.'
    },
    {
      title: 'Python Programming',
      issuer: 'PrepInsta',
      badge: 'Completed',
      desc: 'Python certification covering data structures, algorithms, and OOP principles.'
    }
  ];

  return (
    <section id="credentials" className="py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Experience Timeline Bento Grid */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">// EXPERIENCE & EDUCATION</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-1">
              Career <span className="text-gradient-cyan">Timeline</span>
            </h2>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="bento-card p-6 sm:p-8 space-y-4 group transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 mb-2 rounded text-[11px] font-mono font-bold bg-cyan-400/10 text-cyan-300 border border-cyan-400/30">
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mt-1">
                      <span className="text-slate-200 font-semibold flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-slate-300">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                  {exp.skills.map(s => (
                    <span key={s} className="bento-pill px-2.5 py-0.5 rounded text-slate-300">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Bento Grid */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">// CERTIFICATIONS & CREDENTIALS</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-1">
              Verified <span className="text-gradient-cyan">Achievements</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert) => (
              <motion.div
                key={cert.title}
                whileHover={{ y: -4 }}
                className="bento-card p-5 space-y-3 flex flex-col justify-between group hover:border-cyan-400/50 transition-all duration-300"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <ShieldCheck className="w-5 h-5 text-cyan-400" />
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-950 text-cyan-300 border border-slate-800">
                      {cert.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-mono text-cyan-400 font-semibold">
                    {cert.issuer}
                  </p>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {cert.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
