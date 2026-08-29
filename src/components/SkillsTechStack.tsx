import React from 'react';
import { 
  Video, 
  Layers, 
  Film, 
  Music, 
  Zap, 
  Sparkles,
  Wrench,
  CheckCircle2
} from 'lucide-react';
import { SKILLS_LIST } from '../data/portfolioData';
import { CinematicReveal, CinematicStagger, CinematicItem } from './CinematicReveal';

export const SkillsTechStack: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Video': return <Video className="w-5 h-5 text-cyan-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-purple-400" />;
      case 'Film': return <Film className="w-5 h-5 text-cyan-400" />;
      case 'Music': return <Music className="w-5 h-5 text-emerald-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-pink-400" />;
      default: return <Wrench className="w-5 h-5 text-slate-400" />;
    }
  };

  const softwareBadges = [
    { name: "CapCut Pro (PC & Mobile)", desc: "Viral Velocity & Beat Sync", color: "border-amber-500/40 text-amber-400" },
    { name: "Adobe After Effects", desc: "Kinetic VFX & 3D Motion", color: "border-purple-500/40 text-purple-400" },
    { name: "Adobe Premiere Pro CC", desc: "Master Timeline Pacing", color: "border-cyan-500/40 text-cyan-400" },
    { name: "DaVinci Resolve Studio", desc: "Hollywood Color Grading", color: "border-rose-500/40 text-rose-400" },
    { name: "Sound Design & Foley", desc: "Vocal EQ & Sub-Bass Drops", color: "border-emerald-500/40 text-emerald-400" },
    { name: "Adobe Photoshop", desc: "High-CTR Cover Thumbnails", color: "border-blue-500/40 text-blue-400" }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-950/80 relative border-t border-slate-800/80 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <CinematicReveal direction="up" duration={0.7} className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            Software Arsenal & Video Editing Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Tools & Technical Editing Capabilities
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Every project is produced using industry-standard post-production software for clean exports, flawless motion graphics, and rich audio texture.
          </p>
        </CinematicReveal>

        {/* Software Suite Badges */}
        <CinematicStagger staggerDelay={0.08} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-14">
          {softwareBadges.map((badge, idx) => (
            <CinematicItem key={idx}>
              <div className={`p-4 rounded-2xl bg-slate-900/90 border ${badge.color} text-center space-y-1 h-full flex flex-col justify-center shadow-lg transition-transform hover:-translate-y-1`}>
                <h4 className="text-xs font-bold text-white font-['Outfit']">{badge.name}</h4>
                <p className="text-[10px] text-slate-400">{badge.desc}</p>
              </div>
            </CinematicItem>
          ))}
        </CinematicStagger>

        {/* Skills Cards Grid */}
        <CinematicStagger staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS_LIST.map((skill, index) => (
            <CinematicItem key={index}>
              <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-4 group h-full shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-2xl bg-slate-950 border border-slate-800 group-hover:scale-110 transition-transform">
                    {getIcon(skill.iconName)}
                  </div>
                  <span className="text-[11px] font-mono font-bold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                    {skill.experience}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white font-['Outfit'] mb-1">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                {/* Skill Proficiency Bar */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500 text-[11px]">Proficiency Level</span>
                    <span className="text-white font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </CinematicItem>
          ))}
        </CinematicStagger>

      </div>
    </section>
  );
};
