import React, { useState } from 'react';
import { 
  Scissors, 
  Play, 
  Film, 
  Sparkles, 
  Sliders, 
  Eye, 
  Clock, 
  CheckCircle, 
  Layers, 
  X, 
  Bookmark, 
  Plus, 
  Trash2, 
  Edit3, 
  ExternalLink,
  Instagram,
  ShieldCheck
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { PortfolioVideo } from '../types';
import { CinematicReveal, CinematicStagger, CinematicItem } from './CinematicReveal';

export const EditingStudio: React.FC = () => {
  const { videos, deleteVideo, isBookmarked, toggleBookmark, profile } = usePortfolio();
  const { isAdmin, isOwner } = useAuth();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedVideo, setSelectedVideo] = useState<PortfolioVideo | null>(null);
  const [sliderPosition, setSliderPosition] = useState(50);

  const categories = [
    { id: 'all', label: 'All Edits' },
    { id: 'short-form', label: 'Viral Shorts / Reels' },
    { id: 'youtube-long', label: 'YouTube Storytelling' },
    { id: 'commercial', label: 'Commercial & Brand' },
    { id: 'color-grade', label: 'Cinema Color Grading' },
    { id: 'gaming', label: 'Gaming & Anime' },
  ];

  const filteredVideos = selectedCategory === 'all'
    ? videos
    : videos.filter((v) => v.category === selectedCategory);

  const colorGradeProject = videos.find(p => p.category === 'color-grade') || videos[0];

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = url.match(regExp);
      if (match && match[2].length === 11) {
        return `https://www.youtube-nocookie.com/embed/${match[2]}?autoplay=1&rel=0`;
      }
    }
    if (url.includes('drive.google.com')) {
      const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        return `https://drive.google.com/file/d/${match[1]}/preview`;
      }
    }
    return url;
  };

  const isIframe = (url: string) => {
    return url.includes('youtube.com') || url.includes('youtu.be') || url.includes('drive.google.com') || url.includes('vimeo.com');
  };

  return (
    <section id="portfolio" className="py-20 bg-slate-950 relative border-t border-slate-800/80 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <CinematicReveal direction="up" duration={0.7} className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
            <Film className="w-3.5 h-3.5" />
            Featured Video Works & Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Cinematic Edits Crafted for High Retention & 5,000+ Views
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Browse through short-form viral reels, long-form YouTube documentaries, and cinematic color grades edited by {profile.name}.
          </p>
        </CinematicReveal>

        {/* Category Filter Pills */}
        <CinematicReveal direction="up" delay={0.1} duration={0.6} className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </CinematicReveal>

        {/* Projects Grid with Staggered Viewport Entrance */}
        <CinematicStagger staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredVideos.map((video) => {
            const bookmarked = isBookmarked(video.id);

            return (
              <CinematicItem key={video.id}>
                <div
                  onClick={() => setSelectedVideo(video)}
                  className="group rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 cursor-pointer flex flex-col relative h-full"
                >
                  {/* Thumbnail Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Overlay Badge */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700 text-cyan-400 text-[10px] font-mono font-bold flex items-center gap-1">
                      <Film className="w-3 h-3" />
                      <span>{video.platform}</span>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-slate-950/90 text-white text-[10px] font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{video.duration}</span>
                    </div>

                    {/* Metric Highlight Pill */}
                    <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-emerald-500/90 text-slate-950 text-[10px] font-bold shadow-md">
                      {video.highlightMetric}
                    </div>

                    {/* Bookmark Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(video.id);
                      }}
                      className={`absolute bottom-3 left-3 p-2 rounded-xl backdrop-blur-md transition-colors z-20 ${
                        bookmarked
                          ? 'bg-cyan-500 text-slate-950 shadow-md'
                          : 'bg-slate-950/80 text-slate-300 hover:text-white border border-slate-700'
                      }`}
                      title={bookmarked ? 'Remove Bookmark' : 'Save Bookmark'}
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                    </button>

                    {/* Hover Play Prompt */}
                    <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-xl transform scale-75 group-hover:scale-100 transition-transform">
                        <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span className="font-mono text-cyan-400/90">{video.client}</span>
                        {video.views && <span className="font-bold text-white">{video.views}</span>}
                      </div>

                      <h3 className="text-base font-bold text-white font-['Outfit'] group-hover:text-cyan-400 transition-colors leading-snug">
                        {video.title}
                      </h3>

                      <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                        {video.description}
                      </p>
                    </div>

                    {/* Tags and Software */}
                    <div className="space-y-2 pt-2 border-t border-slate-800/80">
                      <div className="flex flex-wrap gap-1.5">
                        {video.tags?.slice(0, 3).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-400 text-[10px] font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                        <span>{video.software?.join(' • ')}</span>
                        <span className="text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center">
                          Watch Edit →
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              </CinematicItem>
            );
          })}
        </CinematicStagger>

        {/* Before / After Color Grading Slider Box */}
        {colorGradeProject && (
          <CinematicReveal direction="up" duration={0.8} delay={0.15}>
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-2xl">
              <div className="max-w-3xl mx-auto text-center mb-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold uppercase tracking-wider mb-2">
                  <Sliders className="w-3.5 h-3.5" />
                  DaVinci Resolve Studio Demonstration
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                  Interactive Cinema Color Grading Comparison
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Drag the interactive slider below to compare flat log camera footage with {profile.name}'s final node-based Hollywood grade.
                </p>
              </div>

              <div className="max-w-4xl mx-auto relative aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 select-none shadow-2xl">
                {/* After Image (Full Background) */}
                <img
                  src={colorGradeProject.afterImage || "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1200&auto=format&fit=crop&q=80"}
                  alt="After Grade"
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Before Image (Clipped) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={colorGradeProject.beforeImage || "https://images.unsplash.com/photo-1508919801845-fc2ae1bc2a28?w=1200&auto=format&fit=crop&q=80"}
                    alt="Before Grade (Flat Log)"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Slider Divider Line */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-cyan-400 shadow-lg cursor-ew-resize flex items-center justify-center z-10"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="w-8 h-8 -ml-3.5 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center shadow-xl border-2 border-white text-xs font-bold">
                    ↔
                  </div>
                </div>

                {/* Range Input for dragging */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />

                {/* Labels */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[11px] font-mono font-bold text-slate-300 border border-slate-700 pointer-events-none">
                  RAW LOG (Before)
                </div>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-cyan-500/90 text-[11px] font-mono font-bold text-slate-950 pointer-events-none shadow-md">
                  DAVINCI STUDIO GRADE (After)
                </div>
              </div>
            </div>
          </CinematicReveal>
        )}

      </div>

      {/* Project Detail & Video Player Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl text-left space-y-4 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video Player or Thumbnail */}
            <div className="relative aspect-video w-full bg-slate-950">
              {selectedVideo.videoUrl && isIframe(selectedVideo.videoUrl) ? (
                <iframe
                  src={getEmbedUrl(selectedVideo.videoUrl)}
                  title={selectedVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : selectedVideo.videoUrl ? (
                <video
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={selectedVideo.thumbnailUrl}
                  alt={selectedVideo.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}

              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-xs font-bold shadow-md">
                {selectedVideo.highlightMetric}
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-bold uppercase">{selectedVideo.platform} • {selectedVideo.client}</span>
                <h3 className="text-xl font-bold text-white font-['Outfit'] mt-1">{selectedVideo.title}</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{selectedVideo.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 text-[10px] uppercase">Duration:</span>
                  <div className="text-white font-bold">{selectedVideo.duration}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 text-[10px] uppercase">Software Suite:</span>
                  <div className="text-cyan-400 font-bold">{selectedVideo.software?.join(', ')}</div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <a
                  href={profile.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs text-center transition-colors shadow-md shadow-cyan-500/20"
                >
                  Request Similar Edit (WhatsApp)
                </a>
                <a
                  href="https://www.instagram.com/chaudharythe_edit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/30 text-xs font-bold flex items-center gap-1.5"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
