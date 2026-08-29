import React, { useState, useEffect } from 'react';
import { 
  Scissors, 
  Menu, 
  X, 
  CheckCircle2, 
  Instagram, 
  Send, 
  Youtube, 
  User,
  ShieldCheck,
  LogIn,
  Sparkles
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenPhotoModal: () => void;
  onYouTubeClick: () => void;
  onOpenAuthModal: () => void;
  onOpenAdminModal: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenPhotoModal,
  onYouTubeClick,
  onOpenAuthModal,
  onOpenAdminModal,
  activeSection 
}) => {
  const { profile } = usePortfolio();
  const { currentUser, isAdmin, isOwner } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Intro Video', href: '#intro-video', badge: 'Showreel' },
    { label: 'About', href: '#about' },
    { label: 'Video Works', href: '#portfolio', badge: 'Portfolio' },
    { label: 'Skills & Stack', href: '#skills' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl shadow-black/60 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand & Profile DP Thumbnail */}
          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenPhotoModal}
              className="relative p-0.5 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 hover:scale-105 transition-transform group cursor-pointer"
              title="Click to view / change verified profile photo"
            >
              <img 
                src={profile.avatarUrl} 
                alt={profile.name} 
                className="w-10 h-10 rounded-full object-cover border-2 border-slate-950"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-0.5 -right-0.5 bg-cyan-500 text-slate-950 p-0.5 rounded-full shadow">
                <CheckCircle2 className="w-3 h-3" />
              </div>
            </button>

            <a href="#home" className="flex flex-col text-left group">
              <span className="font-extrabold text-sm sm:text-base text-white tracking-tight font-['Outfit'] group-hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                <span>{profile.name}</span>
                {isOwner && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/40">
                    OWNER
                  </span>
                )}
              </span>
              <span className="text-[11px] text-cyan-400 font-mono flex items-center gap-1">
                <Scissors className="w-2.5 h-2.5 text-cyan-400" />
                <span>Video Editor • @chaudharythe_edit</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    isActive 
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                      isActive ? 'bg-slate-950 text-cyan-400' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* User Auth & Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            
            {/* Admin Studio Trigger Button for Owner */}
            {isAdmin && (
              <button
                onClick={onOpenAdminModal}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-600/30 text-cyan-400 border border-cyan-500/40 text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                title="Admin Studio: Change DP, Upload/Update Showreel & Edit Portfolio"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Admin Studio</span>
              </button>
            )}

            {/* Google User Profile / Sign In */}
            {currentUser ? (
              <button
                onClick={onOpenAuthModal}
                className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 transition-colors cursor-pointer"
              >
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'User'}
                    className="w-6 h-6 rounded-lg object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px]">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
                <span className="font-semibold max-w-[90px] truncate">
                  {currentUser.displayName?.split(' ')[0] || 'Account'}
                </span>
              </button>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-cyan-400" />
                <span>Google Sign In</span>
              </button>
            )}

            {/* Instagram */}
            <a
              href="https://www.instagram.com/chaudharythe_edit/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/20 transition-all hover:scale-105"
              title="Open Instagram (@chaudharythe_edit)"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* Telegram */}
            <a
              href="https://t.me/choudharythe_edit"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20 transition-all hover:scale-105"
              title="Join Telegram Channel (@choudharythe_edit)"
            >
              <Send className="w-4 h-4" />
            </a>

            {/* Direct WhatsApp CTA */}
            <a
              href={profile.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-transform active:scale-95"
            >
              <span>WhatsApp Chat</span>
            </a>
          </div>

          {/* Mobile Menu & Auth Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {isAdmin && (
              <button
                onClick={onOpenAdminModal}
                className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold"
              >
                <ShieldCheck className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onOpenAuthModal}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
            >
              <User className="w-4 h-4 text-cyan-400" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-2xl bg-slate-900/95 border border-slate-800 backdrop-blur-xl shadow-2xl space-y-3 animate-in fade-in">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80"
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-cyan-400 font-mono">
                      {link.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>

            {isAdmin && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdminModal();
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Open Admin Studio</span>
              </button>
            )}

            {/* Mobile Socials */}
            <div className="pt-3 border-t border-slate-800 grid grid-cols-3 gap-2">
              <a
                href="https://www.instagram.com/chaudharythe_edit/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 text-xs font-bold flex items-center justify-center gap-1"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Insta</span>
              </a>

              <a
                href="https://t.me/choudharythe_edit"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-bold flex items-center justify-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Telegram</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onYouTubeClick();
                }}
                className="py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold flex items-center justify-center gap-1"
              >
                <Youtube className="w-3.5 h-3.5 text-red-400" />
                <span>YouTube</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
