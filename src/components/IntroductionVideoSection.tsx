import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Sparkles, 
  Film, 
  Video, 
  CheckCircle2, 
  Link as LinkIcon, 
  Upload, 
  RotateCcw,
  Check,
  Instagram,
  Send,
  Eye,
  Scissors,
  ShieldCheck,
  Edit3
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { CinematicReveal } from './CinematicReveal';

interface IntroductionVideoSectionProps {
  onOpenPhotoModal: () => void;
  onYouTubeClick: () => void;
}

export const IntroductionVideoSection: React.FC<IntroductionVideoSectionProps> = ({
  onOpenPhotoModal,
  onYouTubeClick
}) => {
  const { profile, updateProfileSettings } = usePortfolio();
  const { isOwner, isAdmin } = useAuth();

  const [inputUrl, setInputUrl] = useState(profile.introVideoUrl || '');
  const [inputTitle, setInputTitle] = useState(profile.introVideoTitle || '');
  const [showInputModal, setShowInputModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoDuration, setVideoDuration] = useState('0:45');
  const [currentTime, setCurrentTime] = useState('0:00');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoError, setVideoError] = useState(false);
  const [activeSourceIndex, setActiveSourceIndex] = useState(0);

  // Reliable backup video sources
  const defaultVideoSources = [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  ];

  // Helper to detect if a URL is an embeddable iframe (YouTube, Drive, Vimeo)
  const isEmbedIframe = (url: string) => {
    if (!url) return false;
    return (
      url.includes('youtube.com') ||
      url.includes('youtu.be') ||
      url.includes('drive.google.com') ||
      url.includes('vimeo.com')
    );
  };

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    
    // YouTube
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = url.match(regExp);
      if (match && match[2].length === 11) {
        return `https://www.youtube-nocookie.com/embed/${match[2]}?autoplay=1&rel=0`;
      }
    }

    // Google Drive
    if (url.includes('drive.google.com')) {
      const fileIdMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
      if (fileIdMatch && fileIdMatch[1]) {
        return `https://drive.google.com/file/d/${fileIdMatch[1]}/preview`;
      }
    }

    // Vimeo
    if (url.includes('vimeo.com')) {
      const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
      if (vimeoMatch && vimeoMatch[1]) {
        return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
      }
    }

    return url;
  };

  const activeVideoUrl = profile.introVideoUrl || defaultVideoSources[0];

  const handleSaveVideoUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    setIsSaving(true);
    try {
      await updateProfileSettings({
        introVideoUrl: inputUrl.trim(),
        introVideoTitle: inputTitle.trim() || profile.introVideoTitle
      });
      setVideoError(false);
      setSavedSuccess(true);
      setShowInputModal(false);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetVideo = async () => {
    setIsSaving(true);
    try {
      await updateProfileSettings({
        introVideoUrl: defaultVideoSources[0]
      });
      setVideoError(false);
      setActiveSourceIndex(0);
    } finally {
      setIsSaving(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setInputUrl(objectUrl);
    }
  };

  const handleVideoError = () => {
    if (!profile.introVideoUrl && activeSourceIndex < defaultVideoSources.length - 1) {
      setActiveSourceIndex(prev => prev + 1);
    } else {
      setVideoError(true);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const curr = videoRef.current.currentTime;
      const mins = Math.floor(curr / 60);
      const secs = Math.floor(curr % 60);
      setCurrentTime(`${mins}:${secs < 10 ? '0' : ''}${secs}`);

      const dur = videoRef.current.duration;
      if (dur && !isNaN(dur)) {
        const dMins = Math.floor(dur / 60);
        const dSecs = Math.floor(dur % 60);
        setVideoDuration(`${dMins}:${dSecs < 10 ? '0' : ''}${dSecs}`);
      }
    }
  };

  return (
    <section id="intro-video" className="py-16 sm:py-20 bg-slate-950 relative border-t border-slate-800/80 overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <CinematicReveal direction="up" duration={0.7} className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
            <Film className="w-3.5 h-3.5" />
            Introduction & Official Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Meet {profile.name}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Watch the official introduction & editing showcase below. Real-time synced with Firebase database.
          </p>
        </CinematicReveal>

        {/* Main Showcase Layout: Profile Card + Video Player */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Creator Identity & DP Box */}
          <CinematicReveal direction="right" duration={0.8} className="lg:col-span-4 space-y-5 text-left">
            <div className="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-xl shadow-black/60 relative group">
              
              {/* Creator DP & Badge */}
              <div className="flex items-center gap-4 mb-5">
                <button
                  onClick={onOpenPhotoModal}
                  className="relative p-1 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 hover:scale-105 transition-transform group cursor-pointer"
                  title="Click to view / change photo"
                >
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border-2 border-slate-950"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-cyan-500 text-slate-950 p-1 rounded-full shadow-lg">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                </button>

                <div>
                  <h3 className="text-lg font-bold text-white font-['Outfit'] flex items-center gap-1.5">
                    {profile.name}
                  </h3>
                  <a
                    href="https://www.instagram.com/chaudharythe_edit/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-cyan-400 font-mono hover:underline block"
                  >
                    @chaudharythe_edit
                  </a>
                  <div className="text-[11px] text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Available for Video Editing</span>
                  </div>
                </div>
              </div>

              {/* Bio snippet */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                "{profile.bio}"
              </p>

              {/* Verified Specs */}
              <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-slate-800/80 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase">Experience</div>
                  <div className="font-bold text-white">1.5+ Years</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase">Total Views</div>
                  <div className="font-bold text-cyan-400">5,000+</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase">Completed</div>
                  <div className="font-bold text-amber-400">85+ Edits</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase">Mastery</div>
                  <div className="font-bold text-purple-400">Premiere & Resolve</div>
                </div>
              </div>

              {/* Direct Social Links */}
              <div className="pt-4 flex items-center gap-2">
                <a
                  href="https://www.instagram.com/chaudharythe_edit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-pink-500/20 transition-transform active:scale-95"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://t.me/choudharythe_edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-sky-500/20 transition-transform active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                </a>
              </div>

            </div>

            {/* Video Update / Embed Helper Card */}
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between text-xs">
              <div className="text-slate-400">
                <span className="text-white font-semibold">Intro Video Link</span>
                <p className="text-[11px] text-slate-500">
                  {profile.introVideoUrl ? "Cloud Synced Showreel" : "Default showreel active"}
                </p>
              </div>

              {(isOwner || isAdmin) ? (
                <button
                  onClick={() => {
                    setInputUrl(profile.introVideoUrl);
                    setInputTitle(profile.introVideoTitle);
                    setShowInputModal(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1 transition-colors shadow-md shadow-cyan-500/20 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Change Showreel</span>
                </button>
              ) : (
                <div className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 text-[11px] font-mono">
                  Official Reel
                </div>
              )}
            </div>
            
            {savedSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                <Check className="w-4 h-4" />
                <span>Introduction video saved and embedded in Firestore!</span>
              </div>
            )}
          </CinematicReveal>

          {/* Right Column: High-End Video Player */}
          <CinematicReveal direction="left" duration={0.8} className="lg:col-span-8">
            <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl shadow-cyan-500/5 group">
              
              {/* If YouTube / Drive / Vimeo Embed */}
              {activeVideoUrl && isEmbedIframe(activeVideoUrl) ? (
                <div className="relative aspect-video w-full bg-slate-950">
                  <iframe
                    src={getEmbedUrl(activeVideoUrl)}
                    title={profile.introVideoTitle || "Ritik's Introduction Video"}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              ) : videoError ? (
                /* Fallback Elegant Video Preview Card if browser blocked media source */
                <div className="relative aspect-video w-full bg-slate-950 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                  <div className="relative z-10 space-y-3 max-w-md">
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto shadow-xl">
                      <Film className="w-7 h-7" />
                    </div>
                    <h4 className="text-base font-bold text-white font-['Outfit']">
                      {profile.introVideoTitle || "Ritik's Video Showcase Reel"}
                    </h4>
                    <p className="text-xs text-slate-300">
                      Premiere Pro, DaVinci Studio color grades, and After Effects motion typography showcase.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                      {(isOwner || isAdmin) && (
                        <button
                          onClick={() => setShowInputModal(true)}
                          className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-cyan-500/20"
                        >
                          Embed Your Video Link
                        </button>
                      )}
                      <button
                        onClick={handleResetVideo}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold"
                      >
                        Reload Sample
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* HTML5 Video Player Frame */
                <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center overflow-hidden">
                  
                  <video
                    ref={videoRef}
                    key={activeVideoUrl}
                    className="w-full h-full object-cover"
                    loop
                    playsInline
                    preload="auto"
                    onError={handleVideoError}
                    onTimeUpdate={handleTimeUpdate}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  >
                    <source
                      src={activeVideoUrl}
                      type="video/mp4"
                      onError={handleVideoError}
                    />
                    Your browser does not support the video element.
                  </video>

                  {/* Top Bar Overlay */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-800 text-xs font-mono text-cyan-400">
                      <Scissors className="w-3 h-3 text-cyan-400" />
                      <span>{profile.introVideoTitle}</span>
                    </div>

                    <div className="flex items-center gap-2 pointer-events-auto">
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 text-[10px] font-bold">
                        4K 60FPS
                      </span>
                    </div>
                  </div>

                  {/* Big Central Play Button */}
                  {!isPlaying && (
                    <button
                      onClick={togglePlay}
                      className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cyan-500/90 hover:bg-cyan-400 text-slate-950 flex items-center justify-center shadow-2xl shadow-cyan-500/50 transform hover:scale-110 transition-all z-20 cursor-pointer"
                    >
                      <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-slate-950 ml-1" />
                    </button>
                  )}

                  {/* Bottom Controls Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent flex items-center justify-between z-10">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={togglePlay}
                        className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-white text-xs"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                      </button>
                      <button
                        onClick={toggleMute}
                        className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-white text-xs"
                      >
                        {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                      <span className="text-[11px] font-mono text-slate-300">
                        {currentTime} / {videoDuration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {(isOwner || isAdmin) && (
                        <button
                          onClick={() => setShowInputModal(true)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-cyan-400 text-xs font-semibold flex items-center gap-1 border border-slate-700"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Change</span>
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              )}

            </div>
          </CinematicReveal>

        </div>

      </div>

      {/* Video Update Modal for Owner / Admin */}
      {showInputModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Film className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  Update Intro Showcase Video
                </h3>
              </div>
              <button
                onClick={() => setShowInputModal(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveVideoUrl} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Showcase Title
                </label>
                <input
                  type="text"
                  value={inputTitle}
                  onChange={(e) => setInputTitle(e.target.value)}
                  placeholder="e.g. Ritik Kumar Choudhary - Official Reel 2025"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Video URL (YouTube link, Google Drive, MP4, Vimeo)
                </label>
                <input
                  type="url"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://youtu.be/... or https://domain.com/video.mp4"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>

              <div className="pt-1 flex items-center gap-2">
                <label className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 border border-slate-700 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Choose Video File</span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isSaving ? 'Saving to Firestore...' : 'Save & Publish'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
