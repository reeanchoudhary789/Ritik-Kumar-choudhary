import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  ChevronDown, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  Instagram, 
  Youtube, 
  ExternalLink,
  Scissors
} from 'lucide-react';
import { FAQS } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { CinematicReveal } from './CinematicReveal';

interface ContactSectionProps {
  onYouTubeClick: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onYouTubeClick }) => {
  const { profile, submitInquiry } = usePortfolio();
  const { currentUser } = useAuth();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formService, setFormService] = useState('Viral Video Editing & Retainer');
  const [formBudget, setFormBudget] = useState('$300 - $1,000');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.displayName && !formName) setFormName(currentUser.displayName);
      if (currentUser.email && !formEmail) setFormEmail(currentUser.email);
    }
  }, [currentUser]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitInquiry({
        name: formName.trim(),
        email: formEmail.trim(),
        service: formService,
        budget: formBudget,
        message: formMessage.trim()
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Inquiry error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 relative border-t border-slate-800/80 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <CinematicReveal direction="up" duration={0.7} className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            Direct Contact & Collaboration
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Ready to Elevate Your Content?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Reach out directly for YouTube long-form edits, high-retention TikTok/Reel packages, or commercial post-production.
          </p>
        </CinematicReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <CinematicReveal direction="right" duration={0.8} className="lg:col-span-5 space-y-6">
            
            {/* Direct Cards */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
              <h3 className="text-lg font-bold text-white font-['Outfit'] flex items-center gap-2">
                <Scissors className="w-4 h-4 text-cyan-400" />
                <span>Contact {profile.name} Directly</span>
              </h3>

              {/* Email Box */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-mono block">Direct Email</span>
                    <span className="text-xs sm:text-sm font-semibold text-white font-mono break-all">
                      {profile.email}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* WhatsApp / Phone Box */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-mono block">WhatsApp / Phone</span>
                    <span className="text-xs sm:text-sm font-semibold text-white font-mono">
                      {profile.phone}
                    </span>
                  </div>
                </div>
                <a
                  href={profile.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 text-xs font-bold transition-colors"
                >
                  Chat
                </a>
              </div>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">Location</span>
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    India (Remote Worldwide)
                  </span>
                </div>
              </div>
            </div>

            {/* Social Connect Hub */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
              <h4 className="text-sm font-bold text-white font-['Outfit']">Official Social Channels</h4>
              
              <div className="space-y-2.5">
                {/* Instagram Direct Link */}
                <a
                  href="https://www.instagram.com/chaudharythe_edit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-pink-600/20 to-rose-600/10 hover:from-pink-600/30 hover:to-rose-600/20 border border-pink-500/30 text-white font-semibold text-xs flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-pink-500 text-white">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold">Instagram Profile</div>
                      <div className="text-[11px] text-pink-400 font-mono">@chaudharythe_edit</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </a>

                {/* Telegram Direct Link */}
                <a
                  href="https://t.me/choudharythe_edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-sky-600/20 to-blue-600/10 hover:from-sky-600/30 hover:to-blue-600/20 border border-sky-500/30 text-white font-semibold text-xs flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-sky-500 text-white">
                      <Send className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold">Telegram Channel</div>
                      <div className="text-[11px] text-sky-400 font-mono">@choudharythe_edit</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </a>

                {/* YouTube Link with notice */}
                <button
                  onClick={onYouTubeClick}
                  className="w-full p-3.5 rounded-2xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-white font-semibold text-xs flex items-center justify-between transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
                      <Youtube className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-300">YouTube Channel</div>
                      <div className="text-[11px] text-slate-500">Check channel availability</div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                    Check
                  </span>
                </button>
              </div>
            </div>

          </CinematicReveal>

          {/* Right Column: Direct Message Form */}
          <CinematicReveal direction="left" duration={0.8} className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl">
              <h3 className="text-xl font-bold text-white font-['Outfit'] mb-2">
                Send Project Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Fill out the project details below and {profile.name} will respond within 24 hours.
              </p>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-['Outfit']">Inquiry Saved to Cloud!</h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                    Thank you! Your project brief was submitted directly into Firestore. Ritik will review it and reply to {formEmail} shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormMessage('');
                    }}
                    className="mt-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Email</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Project Type</label>
                      <select
                        value={formService}
                        onChange={(e) => setFormService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                      >
                        <option>Viral Reels & Shorts Package</option>
                        <option>YouTube Long-form Video Series</option>
                        <option>Commercial Brand Video</option>
                        <option>Cinema Color Grading Pass</option>
                        <option>Monthly Editor Retainer</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Estimated Budget</label>
                      <select
                        value={formBudget}
                        onChange={(e) => setFormBudget(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                      >
                        <option>Under $300</option>
                        <option>$300 - $800</option>
                        <option>$800 - $2,000</option>
                        <option>$2,000+ (Retainer / Multi-project)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Project Details & Footage Links</label>
                    <textarea
                      rows={4}
                      placeholder="Tell Ritik about your project timeline, raw footage links, desired style, or references..."
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none resize-none"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 transition-transform active:scale-98 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Submitting to Firestore...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Project Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* FAQs Accordion */}
              <div className="mt-8 pt-6 border-t border-slate-800 space-y-3 text-left">
                <h4 className="text-xs font-bold text-slate-400 uppercase font-mono">Frequently Asked Questions</h4>
                {FAQS.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={index}
                      className="rounded-2xl bg-slate-950 border border-slate-800/80 overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="w-full p-3.5 text-left flex items-center justify-between text-xs font-semibold text-slate-200 hover:text-white"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown className={`w-4 h-4 text-cyan-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-3.5 pb-3.5 text-xs text-slate-400 leading-relaxed border-t border-slate-800/60 pt-2.5">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          </CinematicReveal>

        </div>

      </div>
    </section>
  );
};
