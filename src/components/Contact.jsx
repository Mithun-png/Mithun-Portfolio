import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, Send, Check, Copy, MessageSquare, ArrowUpRight, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const { isPurple } = useTheme();
  const email = "smithun.pillai@gmail.com";

  const accentColor = isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]';

  const openDirectEmailApp = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${email}?subject=Opportunity%20/%20Inquiry%20for%20Mithun%20S`;
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);

    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const handleSocialClick = (e, url) => {
    e.preventDefault();
    const target = e.currentTarget;
    target.classList.add('scale-125', isPurple ? 'shadow-[0_0_30px_#c084fc]' : 'shadow-[0_0_30px_#00ff66]', isPurple ? 'border-purple-400' : 'border-green-400');
    
    setTimeout(() => {
      target.classList.remove('scale-125', 'shadow-[0_0_30px_#c084fc]', 'shadow-[0_0_30px_#00ff66]', 'border-purple-400', 'border-green-400');
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 300);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      
      {/* Ambient background lighting */}
      <div className={`absolute bottom-0 right-1/4 w-96 h-96 blur-[160px] rounded-full pointer-events-none transition-colors duration-500 ${
        isPurple ? 'bg-purple-500/5' : 'bg-green-500/5'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono transition-colors duration-500 ${
            isPurple ? 'text-purple-300' : 'text-green-300'
          }`}>
            <Mail className={`w-3.5 h-3.5 ${accentColor}`} />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Build Something <span className="text-gradient-primary">Great</span> Together
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            I'm actively seeking Full Stack & Frontend Developer roles, internships, and engineering opportunities. Feel free to reach out anytime!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Direct Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className={`glass-card rounded-2xl p-8 space-y-6 relative overflow-hidden group transition-all duration-300 ${
              isPurple
                ? 'hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]'
                : 'hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]'
            }`}>
              
              <div className="space-y-2">
                <span className={`text-xs font-mono font-semibold tracking-wider uppercase ${accentColor}`}>Direct Connection</span>
                <h3 className="text-2xl font-bold text-white">Send Direct Email</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Click the button below to compose a direct email message or copy the email address.
                </p>
              </div>

              {/* Email Display Box */}
              <div className={`p-4 rounded-xl bg-slate-950/90 border border-slate-800 flex items-center justify-between gap-3 transition-colors ${
                isPurple ? 'group-hover:border-purple-500/40' : 'group-hover:border-green-500/40'
              }`}>
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className={`w-5 h-5 shrink-0 ${accentColor}`} />
                  <span className="font-mono text-sm sm:text-base text-slate-200 truncate select-all">{email}</span>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className={`p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-all shrink-0 cursor-pointer ${
                    isPurple ? 'hover:text-[#c084fc] hover:border-purple-500/40' : 'hover:text-[#00ff66] hover:border-green-500/40'
                  }`}
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Direct Mail App Trigger Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={openDirectEmailApp}
                className={`w-full flex items-center justify-center gap-2.5 py-4 rounded-xl text-slate-950 font-bold text-sm transition-all duration-300 group/btn cursor-pointer ${
                  isPurple
                    ? 'bg-gradient-to-r from-purple-500 to-[#c084fc] shadow-[0_0_25px_rgba(168,85,247,0.35)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)]'
                    : 'bg-gradient-to-r from-green-500 to-[#00ff66] shadow-[0_0_25px_rgba(34,197,94,0.35)] hover:shadow-[0_0_35px_rgba(34,197,94,0.6)]'
                }`}
              >
                <Send className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                <span>Send Direct Email</span>
              </motion.button>

              {/* Social Link Badges */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <MapPin className={`w-4 h-4 ${accentColor}`} />
                  <span>Krishnagiri, Tamil Nadu</span>
                </div>

                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => handleSocialClick(e, 'https://github.com/Mithun-png')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 transition-all duration-200 cursor-pointer ${
                      isPurple ? 'hover:text-[#c084fc] hover:border-purple-500/60' : 'hover:text-[#00ff66] hover:border-green-500/60'
                    }`}
                  >
                    <Github className={`w-3.5 h-3.5 ${accentColor}`} />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => handleSocialClick(e, 'https://linkedin.com/in/s-mithun')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 transition-all duration-200 cursor-pointer ${
                      isPurple ? 'hover:text-purple-300 hover:border-purple-500/60' : 'hover:text-green-300 hover:border-green-500/60'
                    }`}
                  >
                    <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  </motion.button>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Pure In-App Quick Note Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden min-h-[380px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {formSent ? (
                  /* Animated Pop-Out Announcement Card */
                  <motion.div
                    key="success-popout"
                    initial={{ scale: 0.3, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className={`py-10 px-6 text-center space-y-4 font-mono bg-slate-900/95 border-2 rounded-2xl ${
                      isPurple
                        ? 'border-[#c084fc] shadow-[0_0_45px_rgba(168,85,247,0.45)]'
                        : 'border-[#00ff66] shadow-[0_0_45px_rgba(0,255,102,0.45)]'
                    }`}
                  >
                    <motion.div 
                      initial={{ scale: 0, rotate: -45 }} 
                      animate={{ scale: 1.3, rotate: 0 }}
                      transition={{ delay: 0.15, type: "spring", stiffness: 400 }}
                      className={`w-16 h-16 rounded-full border-2 flex items-center justify-center mx-auto ${
                        isPurple
                          ? 'bg-purple-500/20 border-[#c084fc] text-[#c084fc] shadow-[0_0_25px_#c084fc]'
                          : 'bg-green-500/20 border-[#00ff66] text-[#00ff66] shadow-[0_0_25px_#00ff66]'
                      }`}
                    >
                      <Sparkles className="w-8 h-8 animate-pulse" />
                    </motion.div>
                    
                    <div className="space-y-1">
                      <h4 className="text-2xl font-extrabold text-white">Yay! Message Sent! 🎉</h4>
                      <p className={`text-xs font-bold ${isPurple ? 'text-purple-300' : 'text-green-300'}`}>
                        Your note has been received.
                      </p>
                    </div>

                    <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed font-sans pt-1">
                      Thank you for getting in touch! Mithun S will review your message shortly.
                    </p>
                  </motion.div>
                ) : (
                  /* Form Elements */
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-4 w-full"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className={`w-4 h-4 ${accentColor}`} />
                      <h3 className="text-lg font-bold text-white">Send Quick Note</h3>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Johnson"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className={`w-full px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-200 placeholder-slate-600 focus:outline-none font-sans transition-all ${
                          isPurple ? 'focus:border-purple-500/60' : 'focus:border-green-500/60'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Your Email</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className={`w-full px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-200 placeholder-slate-600 focus:outline-none font-sans transition-all ${
                          isPurple ? 'focus:border-purple-500/60' : 'focus:border-green-500/60'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Message</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Hi Mithun, I'd like to discuss a software engineering opportunity..."
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className={`w-full px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-200 placeholder-slate-600 focus:outline-none font-sans resize-none transition-all ${
                          isPurple ? 'focus:border-purple-500/60' : 'focus:border-green-500/60'
                        }`}
                      ></textarea>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className={`w-full py-3.5 rounded-xl font-bold text-xs border transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                        isPurple
                          ? 'bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border-purple-500/40 hover:border-purple-400'
                          : 'bg-green-500/20 hover:bg-green-500/30 text-green-300 border-green-500/40 hover:border-green-400'
                      }`}
                    >
                      <Send className={`w-3.5 h-3.5 ${accentColor}`} />
                      <span>Send Message</span>
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
