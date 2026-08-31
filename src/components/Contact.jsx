import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, Send, Check, Copy, MessageSquare, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = "smithun.pillai@gmail.com";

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
    target.classList.add('scale-125', 'shadow-[0_0_30px_#ef233c]', 'border-red-500');
    
    setTimeout(() => {
      target.classList.remove('scale-125', 'shadow-[0_0_30px_#ef233c]', 'border-red-500');
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 300);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      
      {/* Ambient background lighting */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
            <Mail className="w-3.5 h-3.5 text-[#ef233c]" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-manrope text-white tracking-tight">
            Let's Build Something <span className="text-gradient-primary">Great</span> Together
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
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
            <div className="glass-card rounded-2xl p-8 space-y-6 relative overflow-hidden group transition-all duration-300 border border-white/10 hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,35,60,0.18)]">
              
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold tracking-wider uppercase text-[#ef233c]">Direct Connection</span>
                <h3 className="text-2xl font-bold font-manrope text-white">Send Direct Email</h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  Click the button below to compose a direct email message or copy the email address.
                </p>
              </div>

              {/* Email Display Box */}
              <div className="p-4 rounded-xl bg-black border border-white/10 flex items-center justify-between gap-3 transition-colors group-hover:border-red-500/30">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="w-5 h-5 shrink-0 text-[#ef233c]" />
                  <span className="font-mono text-sm sm:text-base text-zinc-200 truncate select-all">{email}</span>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:border-red-500/40 transition-all shrink-0 cursor-pointer"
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
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-full bg-[#ef233c] hover:bg-red-600 text-white font-manrope font-bold text-sm shadow-[0_0_25px_rgba(239,35,60,0.35)] hover:shadow-[0_0_35px_rgba(239,35,60,0.6)] transition-all duration-300 group/btn cursor-pointer"
              >
                <Send className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                <span>Send Direct Email</span>
              </motion.button>

              {/* Social Link Badges */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <MapPin className="w-4 h-4 text-[#ef233c]" />
                  <span>Krishnagiri, Tamil Nadu</span>
                </div>

                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => handleSocialClick(e, 'https://github.com/Mithun-png')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-red-500/40 transition-all duration-200 cursor-pointer"
                  >
                    <Github className="w-3.5 h-3.5 text-[#ef233c]" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => handleSocialClick(e, 'https://linkedin.com/in/s-mithun')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-red-500/40 transition-all duration-200 cursor-pointer"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#ef233c]" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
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
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden min-h-[380px] flex flex-col justify-center border border-white/10 hover:border-red-500/40 transition-all">
              
              <AnimatePresence mode="wait">
                {formSent ? (
                  /* Animated Pop-Out Announcement Card */
                  <motion.div
                    key="success-popout"
                    initial={{ scale: 0.3, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className="py-10 px-6 text-center space-y-4 font-mono bg-black/95 border-2 border-[#ef233c] shadow-[0_0_45px_rgba(239,35,60,0.45)] rounded-2xl"
                  >
                    <motion.div 
                      initial={{ scale: 0, rotate: -45 }} 
                      animate={{ scale: 1.3, rotate: 0 }}
                      transition={{ delay: 0.15, type: "spring", stiffness: 400 }}
                      className="w-16 h-16 rounded-full border-2 border-[#ef233c] bg-red-500/20 text-[#ef233c] shadow-[0_0_25px_#ef233c] flex items-center justify-center mx-auto"
                    >
                      <Sparkles className="w-8 h-8 animate-pulse" />
                    </motion.div>
                    
                    <div className="space-y-1">
                      <h4 className="text-2xl font-extrabold font-manrope text-white">Yay! Message Sent! 🎉</h4>
                      <p className="text-xs font-bold text-red-300">
                        Your note has been received.
                      </p>
                    </div>

                    <p className="text-xs text-zinc-300 max-w-xs mx-auto leading-relaxed font-sans pt-1">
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
                      <MessageSquare className="w-4 h-4 text-[#ef233c]" />
                      <h3 className="text-lg font-bold font-manrope text-white">Send Quick Note</h3>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Johnson"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/10 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-red-500/60 font-sans transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1">Your Email</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/10 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-red-500/60 font-sans transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1">Message</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Hi Mithun, I'd like to discuss a software engineering opportunity..."
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/10 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-red-500/60 font-sans resize-none transition-all"
                      ></textarea>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-3.5 rounded-full font-bold text-xs bg-red-500/15 hover:bg-red-500/25 text-red-200 border border-red-500/40 hover:border-red-500 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <Send className="w-3.5 h-3.5 text-[#ef233c]" />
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

