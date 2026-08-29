import React, { useState } from 'react';
import { 
  Scissors, 
  Play, 
  Eye, 
  Award, 
  ArrowRight, 
  Sparkles, 
  Film, 
  CheckCircle2, 
  Copy, 
  Check, 
  Zap, 
  Layers,
  Instagram, 
  Send, 
  Youtube,
  Edit3,
  ShieldCheck
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';

interface HeroSectionProps {
  onOpenPhotoModal: () => void;
  onYouTubeClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenPhotoModal,
  onYouTubeClick
}) => {
  const { profile } = usePortfolio();
  const { isOwner, isAdmin } = useAuth();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="home" className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-slate-950">
      {/* Cinematic Viewfinder / HUD Corner Lines */}
      <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-cyan-500/30 pointer-events-none hidden md:block"></div>
      <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-cyan-500/30 pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-amber-500/30 pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-amber-500/30 pointer-events-none hidden md:block"></div>

      {/* Cinematic anamorphic teal & orange ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-cyan-500/10 via-sky-600/10 to-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cinematic Status Pill & Timecode HUD */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-xl text-xs sm:text-sm text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Available for CapCut Pro & Motion Graphics Projects</span>
            <span className="text-slate-600">•</span>
            <span className="text-cyan-400 font-mono font-medium">India & Worldwide</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/30 text-[11px] font-mono text-cyan-300/90 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span>100+ CLIENT REVIEWS</span>
            <span className="text-slate-600">|</span>
            <span className="text-amber-400">CAPCUT PRO & AFTER EFFECTS</span>
          </div>
        </div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading, Bio, Social & CTA buttons */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Film className="w-3.5 h-3.5" />
              <span>CapCut Pro Specialist • Motion Graphics • Cinematic Video Editor</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-['Outfit'] tracking-tight leading-[1.15]">
              Transforming Raw Footage Into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300">
                Viral High-Retention Stories
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Hi, I'm <strong className="text-white font-semibold">{profile.name}</strong>. {profile.bio}
            </p>

            {/* Verified Social Media Row (Instagram & Telegram + YouTube button) */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-sm space-y-3 shadow-xl">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Official Verified Direct Links:</span>
                </span>
                <span className="text-[11px] text-cyan-400 font-mono">@chaudharythe_edit</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {/* Instagram Direct Link */}
                <a
                  href="https://www.instagram.com/chaudharythe_edit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-pink-500/20 transition-transform active:scale-95"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>

                {/* Telegram Direct Link */}
                <a
                  href="https://t.me/choudharythe_edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 transition-transform active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Telegram</span>
                </a>

                {/* YouTube Link with not found notice */}
                <button
                  onClick={onYouTubeClick}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors cursor-pointer"
                >
                  <Youtube className="w-4 h-4 text-red-400" />
                  <span>YouTube</span>
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#intro-video"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-amber-400 hover:from-cyan-400 hover:to-amber-300 text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-xl shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Watch Video Showcase</span>
              </a>

              <a
                href={profile.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-sm flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <span>WhatsApp ({profile.phone})</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-4 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white font-medium text-xs flex items-center gap-2 transition-colors cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </div>

            {/* Highlights Grid (100+ Reviews, 1.5+ Years, CapCut & Motion VFX) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-left">
                <div className="flex items-center gap-1.5 text-cyan-400 mb-1">
                  <Award className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-mono uppercase text-slate-400">Indian Reviews</span>
                </div>
                <div className="text-xl font-extrabold text-white font-['Outfit']">100+ Reviews</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-left">
                <div className="flex items-center gap-1.5 text-emerald-400 mb-1">
                  <Film className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-mono uppercase text-slate-400">Total Views</span>
                </div>
                <div className="text-xl font-extrabold text-white font-['Outfit']">5,000+</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-left">
                <div className="flex items-center gap-1.5 text-amber-400 mb-1">
                  <Zap className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-mono uppercase text-slate-400">CapCut Velocity</span>
                </div>
                <div className="text-xl font-extrabold text-white font-['Outfit']">Pro Level</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-left">
                <div className="flex items-center gap-1.5 text-purple-400 mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-mono uppercase text-slate-400">Motion VFX</span>
                </div>
                <div className="text-xl font-extrabold text-white font-['Outfit']">3D Kinetic</div>
              </div>
            </div>

          </div>

          {/* Right Column: Ritik's Profile Display Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              
              {/* Outer decorative cinematic teal & amber glow frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-sky-600 to-amber-500 rounded-3xl blur-md opacity-40 group-hover:opacity-75 transition duration-500"></div>

              <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-5 shadow-2xl overflow-hidden text-center space-y-4">
                
                {/* Cinema tape HUD header */}
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-1">
                  <span>CAPCUT PRO</span>
                  <span className="text-amber-400">MOTION GRAPHICS</span>
                  <span>AFTER EFFECTS</span>
                </div>

                {/* DP Box with dynamic picture from Firestore */}
                <div className="relative mx-auto w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-cyan-500/40 bg-slate-950 group">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />

                  {/* Cinema Viewfinder crosshair overlay */}
                  <div className="absolute inset-0 border border-white/10 pointer-events-none rounded-xl m-2 flex items-center justify-center">
                    <div className="w-3 h-3 border-t border-l border-cyan-400/60 absolute top-0 left-0"></div>
                    <div className="w-3 h-3 border-t border-r border-cyan-400/60 absolute top-0 right-0"></div>
                    <div className="w-3 h-3 border-b border-l border-amber-400/60 absolute bottom-0 left-0"></div>
                    <div className="w-3 h-3 border-b border-r border-amber-400/60 absolute bottom-0 right-0"></div>
                  </div>

                  {/* Click to view / change image overlay */}
                  <button
                    onClick={onOpenPhotoModal}
                    className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1.5 text-white text-xs font-bold transition-opacity cursor-pointer"
                  >
                    {isOwner || isAdmin ? (
                      <>
                        <Edit3 className="w-5 h-5 text-cyan-400" />
                        <span>Change Profile DP (Admin)</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-5 h-5 text-cyan-400" />
                        <span>View Profile DP</span>
                      </>
                    )}
                  </button>

                  <div className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-slate-950/90 border border-cyan-500/40 text-cyan-400 text-[10px] font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                    <span>{isOwner ? 'Owner' : 'Verified'}</span>
                  </div>
                </div>

                {/* Identity info */}
                <div>
                  <h3 className="text-xl font-bold text-white font-['Outfit']">
                    {profile.name}
                  </h3>
                  <a
                    href="https://www.instagram.com/chaudharythe_edit/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-cyan-400 font-mono hover:underline"
                  >
                    @chaudharythe_edit
                  </a>
                </div>

                {/* Quick Editor Badge Matrix */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-mono">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold">
                    CapCut Pro
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 font-semibold">
                    Motion Graphics
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                    Premiere Pro
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                    DaVinci Resolve
                  </span>
                </div>

                {/* Direct Action Link */}
                <div className="pt-1">
                  <a
                    href="#intro-video"
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-cyan-400" />
                    <span>Play Introduction Video</span>
                  </a>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
