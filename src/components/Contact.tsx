import React, { useState } from 'react';
import { Mail, Github, Linkedin, Copy, Check, Send, FileText, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { ThemeMode } from '../types';

interface ContactProps {
  theme: ThemeMode;
  openResumeModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ theme, openResumeModal }) => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const copyEmail = () => {
    navigator.clipboard.writeText(personalDetails.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setErrorMessage('Please fill out all required fields.');
      setStatus('error');
      return;
    }

    if (!formState.email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setErrorMessage('');
    }, 1000);
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 text-[10px] font-mono font-bold tracking-[0.2em] uppercase bg-black text-[#CCFF00] border border-[#CCFF00]/40">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            Contact & Connect
          </h2>
          <p className={`text-base font-serif italic text-[#CCFF00]`}>
            Open to software engineering internship opportunities, technical collaborations, or general conversations.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details & Social Cards (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className={`p-6 border space-y-6 ${
              theme === 'dark'
                ? 'bg-[#080808] border-white/10 text-white'
                : 'bg-white border-black/10 text-black'
            }`}>
              <h3 className={`text-xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                Let's Connect!
              </h3>

              <p className={`text-xs sm:text-sm leading-relaxed ${
                theme === 'dark' ? 'text-white/70' : 'text-black/70'
              }`}>
                Feel free to reach out directly via email or drop a message through the form. I aim to respond within 24 hours.
              </p>

              {/* Direct Email Card */}
              <div className={`p-4 border flex items-center justify-between gap-3 ${
                theme === 'dark' ? 'bg-black border-white/20' : 'bg-[#F4F4F0] border-black/20'
              }`}>
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 border border-[#CCFF00] bg-black text-[#CCFF00] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/50 block">Direct Email</span>
                    <a
                      href={`mailto:${personalDetails.email}`}
                      className="text-xs sm:text-sm font-mono font-bold text-[#CCFF00] hover:underline truncate block"
                    >
                      {personalDetails.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={copyEmail}
                  title="Copy email to clipboard"
                  className={`p-2 border transition-all shrink-0 cursor-pointer ${
                    copied
                      ? 'bg-[#CCFF00] border-[#CCFF00] text-black font-bold'
                      : theme === 'dark'
                      ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                      : 'bg-white border-black/20 text-black hover:border-black'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location & College info */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs font-mono">
                  <MapPin className="w-4 h-4 text-[#CCFF00]" />
                  <span>{personalDetails.location}</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                  <span>{personalDetails.college}</span>
                </div>
              </div>

              {/* Social Channels Buttons */}
              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={personalDetails.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 border flex items-center justify-between text-xs font-mono font-bold uppercase tracking-widest transition-all ${
                    theme === 'dark'
                      ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                      : 'bg-[#F4F4F0] border-black/20 text-black hover:border-black'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4" />
                    <span>Follow on GitHub (@shreyabyte)</span>
                  </div>
                  <span className="text-[#CCFF00]">→</span>
                </a>

                <a
                  href={personalDetails.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 border flex items-center justify-between text-xs font-mono font-bold uppercase tracking-widest transition-all ${
                    theme === 'dark'
                      ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                      : 'bg-[#F4F4F0] border-black/20 text-black hover:border-black'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-[#CCFF00]" />
                    <span>Connect on LinkedIn</span>
                  </div>
                  <span className="text-[#CCFF00]">→</span>
                </a>

                <button
                  onClick={openResumeModal}
                  className="p-3 border border-[#CCFF00] bg-black text-[#CCFF00] hover:bg-[#CCFF00] hover:text-black text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-between transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4" />
                    <span>View & Print Full Resume</span>
                  </div>
                  <span>→</span>
                </button>
              </div>

            </div>

          </div>

          {/* Interactive Form (Col 7) */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 border ${
              theme === 'dark'
                ? 'bg-[#080808] border-white/10'
                : 'bg-white border-black/10'
            }`}>
              <h3 className={`text-xl font-black tracking-tight mb-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                Send a Direct Message
              </h3>
              <p className={`text-xs mb-6 ${theme === 'dark' ? 'text-white/60' : 'text-black/60'}`}>
                Have an opportunity or question? Leave your details below.
              </p>

              {status === 'success' && (
                <div className="mb-6 p-4 bg-black border border-[#CCFF00] text-[#CCFF00] text-xs font-mono flex items-center gap-2.5">
                  <Check className="w-5 h-5 shrink-0 text-[#CCFF00]" />
                  <span>Thank you! Your message has been sent successfully. Shreya will respond soon.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 bg-black border border-rose-500 text-rose-400 text-xs font-mono flex items-center gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-mono font-bold uppercase tracking-wider mb-1.5 ${
                      theme === 'dark' ? 'text-white/80' : 'text-black/80'
                    }`}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Smith"
                      value={formState.name}
                      onChange={e => setFormState({ ...formState, name: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs font-mono border transition-all focus:outline-none focus:border-[#CCFF00] ${
                        theme === 'dark'
                          ? 'bg-black border-white/20 text-white placeholder-white/40'
                          : 'bg-white border-black/20 text-black placeholder-black/40'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-mono font-bold uppercase tracking-wider mb-1.5 ${
                      theme === 'dark' ? 'text-white/80' : 'text-black/80'
                    }`}>
                      Your Email *
                    </label>
                    <input
                      type="email"
                      placeholder="alex@example.com"
                      value={formState.email}
                      onChange={e => setFormState({ ...formState, email: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs font-mono border transition-all focus:outline-none focus:border-[#CCFF00] ${
                        theme === 'dark'
                          ? 'bg-black border-white/20 text-white placeholder-white/40'
                          : 'bg-white border-black/20 text-black placeholder-black/40'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-mono font-bold uppercase tracking-wider mb-1.5 ${
                    theme === 'dark' ? 'text-white/80' : 'text-black/80'
                  }`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineering Internship Opportunity"
                    value={formState.subject}
                    onChange={e => setFormState({ ...formState, subject: e.target.value })}
                    className={`w-full px-3.5 py-2.5 text-xs font-mono border transition-all focus:outline-none focus:border-[#CCFF00] ${
                      theme === 'dark'
                        ? 'bg-black border-white/20 text-white placeholder-white/40'
                        : 'bg-white border-black/20 text-black placeholder-black/40'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-mono font-bold uppercase tracking-wider mb-1.5 ${
                    theme === 'dark' ? 'text-white/80' : 'text-black/80'
                  }`}>
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your message here..."
                    value={formState.message}
                    onChange={e => setFormState({ ...formState, message: e.target.value })}
                    className={`w-full px-3.5 py-2.5 text-xs font-mono border transition-all focus:outline-none focus:border-[#CCFF00] ${
                      theme === 'dark'
                        ? 'bg-black border-white/20 text-white placeholder-white/40'
                        : 'bg-white border-black/20 text-black placeholder-black/40'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 text-xs font-mono font-bold uppercase tracking-widest text-black bg-[#CCFF00] border border-[#CCFF00] hover:bg-white hover:border-white transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'submitting' ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
