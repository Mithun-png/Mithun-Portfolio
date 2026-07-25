import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, Send, Check, Copy, ArrowUpRight } from 'lucide-react';

export default function ContactBento() {
  const [copied, setCopied] = useState(false);
  const email = "smithun.pillai@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-16 relative overflow-hidden">
      
      {/* Ambient background lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bento-card p-8 sm:p-12 text-center space-y-8 relative overflow-hidden group shadow-2xl border border-slate-800"
        >
          {/* Card Header */}
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold text-cyan-400 tracking-widest uppercase">// INQUIRIES & OPPORTUNITIES</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Ready to <span className="text-gradient-cyan">Collaborate?</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              I'm actively seeking Full Stack & Frontend Developer opportunities. Send a message to discuss technical roles or software projects.
            </p>
          </div>

          {/* Primary CTA Button */}
          <div className="max-w-md mx-auto space-y-4">
            <a
              href={`mailto:${email}?subject=Opportunity%20/%20Inquiry%20for%20Mithun%20S`}
              className="w-full flex items-center justify-center gap-3 py-4 px-8 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(34,211,238,0.35)] hover:shadow-[0_0_45px_rgba(34,211,238,0.6)] transition-all duration-300 group/btn"
            >
              <Send className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              <span>Send Message (`smithun.pillai@gmail.com`)</span>
            </a>

            {/* Email copy bar */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2 max-w-sm mx-auto text-xs font-mono">
              <span className="text-slate-300 truncate select-all">{email}</span>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-cyan-400 transition-colors shrink-0"
                title="Copy Email"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Location & Social Badges */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-3xl mx-auto text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Krishnagiri, Tamil Nadu, India</span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/Mithun-png"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-slate-500" />
              </a>

              <a
                href="https://linkedin.com/in/s-mithun"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-slate-500" />
              </a>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
