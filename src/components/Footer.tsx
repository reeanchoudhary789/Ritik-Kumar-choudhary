import React from 'react';
import { 
  Scissors, 
  ArrowUp, 
  CheckCircle2, 
  Instagram, 
  Send, 
  Youtube, 
  Mail, 
  Phone,
  Film
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface FooterProps {
  onOpenPhotoModal: () => void;
  onYouTubeClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPhotoModal, onYouTubeClick }) => {
  const { profile } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenPhotoModal}
                className="relative p-0.5 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 hover:scale-105 transition-transform cursor-pointer"
                title="View / change verified profile picture"
              >
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-950"
                  referrerPolicy="no-referrer"
                />
              </button>
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-1.5 font-['Outfit']">
                  {profile.name}
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                </h3>
                <div className="text-xs text-cyan-400 font-mono">
                  {profile.tagline} • @chaudharythe_edit
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
              "{profile.bio}"
            </p>

            <div className="text-xs text-slate-400 font-mono space-y-1">
              <div>Email: <a href={`mailto:${profile.email}`} className="text-cyan-400 hover:underline">{profile.email}</a></div>
              <div>WhatsApp: <a href={profile.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">{profile.phone}</a></div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 text-left space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-['Outfit'] mb-3">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><a href="#intro-video" className="hover:text-cyan-400 transition-colors">Introduction Video & Showreel</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About {profile.name}</a></li>
              <li><a href="#portfolio" className="hover:text-cyan-400 transition-colors">Video Works & Edits</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors">Software & Capabilities</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact / Book Project</a></li>
            </ul>
          </div>

          {/* Social Links & Back to top */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between space-y-4 text-left md:text-right">
            
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-['Outfit']">
                Official Channels
              </h4>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.instagram.com/chaudharythe_edit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/20 transition-all hover:scale-105"
                  title="Instagram (@chaudharythe_edit)"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href="https://t.me/choudharythe_edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20 transition-all hover:scale-105"
                  title="Telegram Channel (@choudharythe_edit)"
                >
                  <Send className="w-4 h-4" />
                </a>

                <button
                  onClick={onYouTubeClick}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-red-400 border border-slate-700 transition-colors cursor-pointer"
                  title="YouTube Info"
                >
                  <Youtube className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Back to Top</span>
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onOpenPhotoModal} className="hover:text-cyan-400 transition-colors">
              Official Photo DP
            </button>
            <span>•</span>
            <a href="#intro-video" className="hover:text-cyan-400 transition-colors">Intro Video</a>
            <span>•</span>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">WhatsApp Contact</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
