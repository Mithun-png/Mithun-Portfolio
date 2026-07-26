import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Certifications() {
  const { isPurple } = useTheme();

  const accentColor = isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]';

  const certifications = [
    {
      id: 'azure-ai',
      title: 'Azure AI Fundamentals',
      issuer: 'Microsoft',
      badge: 'Certified',
      borderColor: isPurple ? 'hover:border-purple-400' : 'hover:border-green-400',
      glowColor: isPurple ? 'hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]' : 'hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]',
      iconColor: isPurple ? 'text-[#c084fc] bg-purple-500/10 border-purple-500/30' : 'text-[#00ff66] bg-green-500/10 border-green-500/30',
      description: 'Foundational knowledge of machine learning and artificial intelligence concepts and related Microsoft Azure services.',
      topics: ['Computer Vision', 'Natural Language Processing', 'Azure AI Services', 'Machine Learning Core']
    },
    {
      id: 'nptel-cloud',
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      badge: 'Completed',
      borderColor: isPurple ? 'hover:border-fuchsia-400' : 'hover:border-emerald-400',
      glowColor: isPurple ? 'hover:shadow-[0_0_30px_rgba(232,121,249,0.25)]' : 'hover:shadow-[0_0_30px_rgba(52,211,153,0.25)]',
      iconColor: isPurple ? 'text-fuchsia-400 bg-fuchsia-400/10 border-fuchsia-400/30' : 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
      description: 'Comprehensive certification covering cloud architecture, distributed systems, virtualization, and cloud infrastructure.',
      topics: ['Distributed Systems', 'Virtualization', 'Cloud Architecture', 'IaaS / PaaS / SaaS']
    },
    {
      id: 'maiyyam-fullstack',
      title: 'Full Stack Development',
      issuer: 'Maiyyam Knowledge & Careers',
      badge: 'Certified',
      borderColor: isPurple ? 'hover:border-purple-400' : 'hover:border-green-400',
      glowColor: isPurple ? 'hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]' : 'hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]',
      iconColor: isPurple ? 'text-purple-300 bg-purple-500/10 border-purple-500/30' : 'text-green-300 bg-green-500/10 border-green-500/30',
      description: 'Hands-on practical certification in building modern web applications, REST APIs, database normalization, and React UIs.',
      topics: ['React.js', 'Node.js & Express', 'MySQL Databases', 'RESTful API Design']
    },
    {
      id: 'prepinsta-python',
      title: 'Python Programming',
      issuer: 'PrepInsta',
      badge: 'Completed',
      borderColor: isPurple ? 'hover:border-indigo-400' : 'hover:border-lime-400',
      glowColor: isPurple ? 'hover:shadow-[0_0_30px_rgba(129,140,248,0.25)]' : 'hover:shadow-[0_0_30px_rgba(163,230,53,0.25)]',
      iconColor: isPurple ? 'text-indigo-300 bg-indigo-400/10 border-indigo-400/30' : 'text-lime-300 bg-lime-400/10 border-lime-400/30',
      description: 'In-depth Python programming certification focusing on data structures, algorithms, object-oriented programming, and scripting.',
      topics: ['Data Structures', 'OOP Concepts', 'Algorithmic Logic', 'Scripting & Automation']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-slate-950/70 border-t border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono transition-colors duration-500 ${
            isPurple ? 'text-purple-300' : 'text-green-300'
          }`}>
            <Award className={`w-3.5 h-3.5 ${accentColor}`} />
            <span>Verified Credentials</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications & <span className="text-gradient-primary">Achievements</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Industry recognized certifications validating technical skills in AI, Cloud Infrastructure, Full Stack Engineering, and Python Programming.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative group transition-all duration-300 border border-slate-800/80 ${cert.borderColor} ${cert.glowColor}`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center font-bold shrink-0 ${cert.iconColor}`}>
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold text-white transition-colors ${
                        isPurple ? 'group-hover:text-purple-300' : 'group-hover:text-green-300'
                      }`}>
                        {cert.title}
                      </h3>
                      <p className={`text-xs font-mono font-semibold mt-0.5 ${accentColor}`}>
                        Issued by {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-900 text-slate-300 border border-slate-800 shrink-0 flex items-center gap-1">
                    <CheckCircle2 className={`w-3 h-3 ${accentColor}`} />
                    {cert.badge}
                  </span>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed pt-1">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.topics.map(topic => (
                    <span
                      key={topic}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono bg-slate-950/80 text-slate-300 border border-slate-800/80 transition-colors ${
                        isPurple ? 'group-hover:border-purple-500/30' : 'group-hover:border-green-500/30'
                      }`}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Sparkles className={`w-3.5 h-3.5 ${accentColor}`} />
                  Verified Learning
                </span>
                <span className={`font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 ${accentColor}`}>
                  {cert.issuer} Certified →
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
