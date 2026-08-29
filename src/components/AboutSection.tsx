import React from 'react';
import { 
  Scissors, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Film, 
  Zap,
  Clock,
  Award,
  Video,
  Volume2,
  Tv
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { CinematicReveal, CinematicStagger, CinematicItem } from './CinematicReveal';

export const AboutSection: React.FC = () => {
  const editingPrinciples = [
    {
      icon: Zap,
      title: "CapCut Pro Speed & Velocity Cuts",
      desc: "Mastering CapCut Pro (PC & Mobile) optical flow slow motion, velocity speed-ramping, 3D smooth zooms, and trending audio beat drops."
    },
    {
      icon: Layers,
      title: "3D Motion Graphics & VFX",
      desc: "Custom After Effects kinetic typography, animated infographic charts, rotoscoping, HUD overlays, and seamless match cuts."
    },
    {
      icon: Film,
      title: "Hollywood Color Science",
      desc: "Node-based color grading in DaVinci Resolve Studio with custom LUTs, skin-tone isolation, and cinematic film grain."
    },
    {
      icon: Volume2,
      title: "Layered Foley & Sound Design",
      desc: "Sub-bass hits, custom whooshes, ambient risers, and voice equalization that make every visual transition hit with tactile impact."
    }
  ];

  const milestones = [
    {
      year: "2025 - Present",
      title: "CapCut Pro & Motion Graphics Specialist",
      desc: "Managing high-pace video editing pipelines for 100+ Indian creators and brands, producing viral CapCut reels and 3D After Effects motion graphics."
    },
    {
      year: "2024 - 2025",
      title: "Viral Short-Form & YouTube Pacing Specialist",
      desc: "Crafted high-conversion editing styles for Reels and Shorts, producing 100+ successful video projects with 99.4% client satisfaction."
    },
    {
      year: "2024 (Early)",
      title: "Post-Production Mastery & Motion Design",
      desc: "Specialized in DaVinci Resolve Studio color pipelines, Premiere Pro multi-track syncing, sound foley layering, and Boris FX suites."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-950/60 border-t border-slate-800/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <CinematicReveal direction="up" duration={0.7} className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            About Ritik Kumar Choudhary
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Crafting Visuals That Keep Audiences Hooked
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            I help creators, agencies, and businesses scale their digital presence through cinematic video editing, pacing psychology, and unforgettable sound design.
          </p>
        </CinematicReveal>

        {/* 4 Pillars of Video Editing */}
        <CinematicStagger staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {editingPrinciples.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <CinematicItem key={index}>
                <div 
                  className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm hover:border-cyan-500/40 transition-all group h-full shadow-lg"
                >
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white font-['Outfit'] mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {principle.desc}
                  </p>
                </div>
              </CinematicItem>
            );
          })}
        </CinematicStagger>

        {/* Story & Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Editor Philosophy & Highlights */}
          <CinematicReveal direction="right" duration={0.8} className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
              <Film className="w-3.5 h-3.5" />
              <span>Editing Philosophy</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
              "Great editing isn't just cutting clips — it's controlling human attention."
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              Every millisecond on screen matters. I analyze viewer drop-off patterns and construct seamless visual narratives that maintain dopamine loops from start to finish.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Fast Turnaround Times</h4>
                  <p className="text-xs text-slate-400 mt-0.5">24 to 48 hours delivery for short-form reels; 3 to 4 days for long-form master edits.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">ProRes & 4K Quality Standards</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Clean exports optimized for Instagram algorithm, YouTube bitrate, and TikTok codecs.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={PROFILE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 font-mono"
              >
                <span>Follow Ritik on Instagram ({PROFILE_INFO.handle})</span>
                <span>→</span>
              </a>
            </div>
          </CinematicReveal>

          {/* Right Column: Timeline */}
          <CinematicReveal direction="left" duration={0.8} className="lg:col-span-6 space-y-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-xl">
              <h4 className="text-lg font-bold text-white font-['Outfit'] mb-6 flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>Experience & Journey</span>
              </h4>

              <div className="space-y-6 relative border-l-2 border-slate-800 ml-3 pl-6">
                {milestones.map((m, idx) => (
                  <div key={idx} className="relative">
                    {/* Dot on timeline */}
                    <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-cyan-500 border-2 border-slate-950 shadow-sm shadow-cyan-500"></div>
                    
                    <span className="text-[11px] font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                      {m.year}
                    </span>
                    <h5 className="text-sm font-bold text-white font-['Outfit'] mt-1.5">{m.title}</h5>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </CinematicReveal>

        </div>

      </div>
    </section>
  );
};
