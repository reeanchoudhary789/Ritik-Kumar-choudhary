import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  User, 
  Video, 
  Film, 
  MessageSquare, 
  Mail, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Check, 
  Upload, 
  ExternalLink,
  Sparkles,
  Phone,
  MapPin,
  Clock,
  Star,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { usePortfolio, FirestoreVideoItem } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { compressAndResizeImage, isPayloadSafeForFirestore } from '../utils/imageUtils';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  const { 
    profile, 
    updateProfileSettings, 
    videos, 
    addVideo, 
    updateVideo, 
    deleteVideo,
    inquiries,
    deleteInquiry,
    reviews,
    deleteReview
  } = usePortfolio();

  const { currentUser, isOwner, isAdmin } = useAuth();

  const [activeTab, setActiveTab] = useState<'profile' | 'video' | 'portfolio' | 'inquiries' | 'reviews'>('profile');

  // Form states for Profile Settings
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl);
  const [name, setName] = useState(profile.name);
  const [tagline, setTagline] = useState(profile.tagline);
  const [bio, setBio] = useState(profile.bio);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [whatsappLink, setWhatsappLink] = useState(profile.whatsappLink);
  const [location, setLocation] = useState(profile.location);

  // Form state for Intro Video
  const [introVideoUrl, setIntroVideoUrl] = useState(profile.introVideoUrl);
  const [introVideoTitle, setIntroVideoTitle] = useState(profile.introVideoTitle);

  // Add/Edit Video Modal
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoCategory, setVideoCategory] = useState('Reels & Shorts');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoThumbnail, setVideoThumbnail] = useState('');
  const [videoClient, setVideoClient] = useState('');
  const [videoViews, setVideoViews] = useState('');
  const [videoDuration, setVideoDuration] = useState('');
  const [videoDescription, setVideoDescription] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  // Security Check: If user is not admin / owner, do not allow any changes
  if (!isOwner && !isAdmin) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white font-['Outfit']">Admin Access Restricted</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Sirf Admin/Owner (<strong className="text-cyan-400">reeanchoudhary9973417255@gmail.com</strong>) hi portfolio data, DP, videos aur settings edit kar sakte hain. Normal users keval view aur review submit kar sakte hain.
          </p>
          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!isPayloadSafeForFirestore(avatarUrl)) {
      setErrorMessage('Avatar image size is too large for database. Please select another image or link.');
      return;
    }

    setIsSaving(true);
    try {
      await updateProfileSettings({
        avatarUrl,
        name,
        tagline,
        bio,
        email,
        phone,
        whatsappLink,
        location
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (err) {
      console.error(err);
      setErrorMessage(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveIntroVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSaving(true);
    try {
      await updateProfileSettings({
        introVideoUrl,
        introVideoTitle
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (err) {
      console.error(err);
      setErrorMessage(err instanceof Error ? err.message : 'Failed to update intro video');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAvatarFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);
    setIsCompressing(true);

    try {
      const compressed = await compressAndResizeImage(file, {
        maxWidth: 480,
        maxHeight: 480,
        quality: 0.85,
        maxSizeBytes: 200 * 1024
      });
      setAvatarUrl(compressed);
    } catch (err) {
      console.error('Avatar upload compression error:', err);
      setErrorMessage(err instanceof Error ? err.message : 'Failed to compress photo');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleThumbnailFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);
    setIsCompressing(true);

    try {
      const compressed = await compressAndResizeImage(file, {
        maxWidth: 960,
        maxHeight: 540,
        quality: 0.82,
        maxSizeBytes: 250 * 1024
      });
      setVideoThumbnail(compressed);
    } catch (err) {
      console.error('Thumbnail upload compression error:', err);
      setErrorMessage(err instanceof Error ? err.message : 'Failed to compress thumbnail');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleOpenNewVideo = () => {
    setEditingVideoId(null);
    setVideoTitle('');
    setVideoCategory('Reels & Shorts');
    setVideoUrl('');
    setVideoThumbnail('https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=80');
    setVideoClient('');
    setVideoViews('100K+');
    setVideoDuration('0:45');
    setVideoDescription('High-retention video edit with dynamic text animations and SFX.');
    setShowVideoModal(true);
  };

  const handleOpenEditVideo = (v: FirestoreVideoItem) => {
    setEditingVideoId(v.id);
    setVideoTitle(v.title);
    setVideoCategory(v.category);
    setVideoUrl(v.videoUrl);
    setVideoThumbnail(v.thumbnail || '');
    setVideoClient(v.client || '');
    setVideoViews(v.views || '');
    setVideoDuration(v.duration || '');
    setVideoDescription(v.description || '');
    setShowVideoModal(true);
  };

  const handleSaveVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (videoThumbnail && !isPayloadSafeForFirestore(videoThumbnail)) {
      setErrorMessage('Video thumbnail is too large for database. Please select another image.');
      return;
    }

    setIsSaving(true);
    try {
      if (editingVideoId) {
        await updateVideo(editingVideoId, {
          title: videoTitle,
          category: videoCategory,
          videoUrl,
          thumbnail: videoThumbnail,
          client: videoClient,
          views: videoViews,
          duration: videoDuration,
          description: videoDescription
        });
      } else {
        await addVideo({
          title: videoTitle,
          category: videoCategory,
          videoUrl,
          thumbnail: videoThumbnail,
          client: videoClient,
          views: videoViews,
          duration: videoDuration,
          description: videoDescription,
          isFeatured: true
        });
      }
      setShowVideoModal(false);
    } catch (err) {
      console.error(err);
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save video project');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white font-['Outfit']">Admin Studio & Database Control</h3>
                {isOwner && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30">
                    OWNER
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                Manage App DP, Intro Showreel, Works, Inquiries, and Reviews in Firestore
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 py-2.5 bg-slate-950/40 border-b border-slate-800 overflow-x-auto">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'profile'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profile & DP Picture</span>
          </button>

          <button
            onClick={() => setActiveTab('video')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'video'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Intro Showreel</span>
          </button>

          <button
            onClick={() => setActiveTab('portfolio')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'portfolio'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Portfolio Works ({videos.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'inquiries'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Inquiries Inbox ({inquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'reviews'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Reviews ({reviews.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 text-left">
          
          {saveSuccess && (
            <div className="mb-5 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Saved and updated successfully in Firestore database!</span>
            </div>
          )}

          {errorMessage && (
            <div className="mb-5 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* 1. Profile & DP Tab */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-6">
              
              {/* DP Editor Box */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <h4 className="text-sm font-bold text-white font-['Outfit'] flex items-center gap-2">
                  <User className="w-4 h-4 text-cyan-400" />
                  <span>Profile Photo / DP (Permanent Sync)</span>
                </h4>

                <div className="flex flex-col sm:flex-row items-center gap-5">
                  <div className="relative group">
                    <img
                      src={avatarUrl}
                      alt="Avatar Preview"
                      className="w-24 h-24 rounded-2xl object-cover border-2 border-cyan-500 shadow-xl"
                      referrerPolicy="no-referrer"
                    />
                    <label className="absolute inset-0 bg-black/60 rounded-2xl flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-[10px] font-bold">
                      <Upload className="w-4 h-4 mb-0.5" />
                      <span>Change</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex-1 space-y-2 w-full">
                    <label className="block text-xs font-semibold text-slate-300">
                      Avatar Image URL or Direct Link:
                    </label>
                    <input
                      type="text"
                      value={avatarUrl}
                      onChange={(e) => setAvatarUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-semibold flex items-center gap-1.5 border border-slate-700">
                        {isCompressing ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Optimizing...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload from device</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={isCompressing}
                          onChange={handleAvatarFileUpload}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setAvatarUrl(profile.avatarUrl)}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-semibold"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Editor Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Tagline</label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Contact Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">WhatsApp Direct Link</label>
                  <input
                    type="text"
                    value={whatsappLink}
                    onChange={(e) => setWhatsappLink(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">About Bio Story</label>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Updating Database...' : 'Save Profile Changes'}</span>
              </button>
            </form>
          )}

          {/* 2. Intro Showreel Video Tab */}
          {activeTab === 'video' && (
            <form onSubmit={handleSaveIntroVideo} className="space-y-6">
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <h4 className="text-sm font-bold text-white font-['Outfit'] flex items-center gap-2">
                  <Video className="w-4 h-4 text-cyan-400" />
                  <span>Main Introduction & Showreel Video URL</span>
                </h4>
                <p className="text-xs text-slate-400">
                  Provide any YouTube link, Google Drive video link, Vimeo URL, or direct MP4 URL to display as your main introduction video.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Video Title</label>
                    <input
                      type="text"
                      value={introVideoTitle}
                      onChange={(e) => setIntroVideoTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Video Link (YouTube, Drive, MP4)</label>
                    <input
                      type="text"
                      value={introVideoUrl}
                      onChange={(e) => setIntroVideoUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=... or https://drive.google.com/..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-2">
                  <span className="text-[11px] text-slate-400 self-center">Sample Streams:</span>
                  <button
                    type="button"
                    onClick={() => setIntroVideoUrl("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-[10px] text-cyan-400 font-mono"
                  >
                    Sample Reel 1
                  </button>
                  <button
                    type="button"
                    onClick={() => setIntroVideoUrl("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-[10px] text-cyan-400 font-mono"
                  >
                    Sample Reel 2
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Updating Database...' : 'Save Video Showreel'}</span>
              </button>
            </form>
          )}

          {/* 3. Portfolio Videos Tab */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white font-['Outfit']">Portfolio Videos Showcase</h4>
                  <p className="text-xs text-slate-400">Add, edit or delete video works stored in Firestore</p>
                </div>
                <button
                  onClick={handleOpenNewVideo}
                  className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Video Project</span>
                </button>
              </div>

              {/* Videos Table/List */}
              <div className="space-y-3">
                {videos.map((vid) => (
                  <div
                    key={vid.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={vid.thumbnail}
                        alt={vid.title}
                        className="w-16 h-12 rounded-xl object-cover border border-slate-800 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <h5 className="text-xs font-bold text-white truncate font-['Outfit']">{vid.title}</h5>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono mt-0.5">
                          <span className="px-1.5 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-800">
                            {vid.category}
                          </span>
                          <span>• {vid.duration}</span>
                          <span>• {vid.views}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        onClick={() => handleOpenEditVideo(vid)}
                        className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
                        title="Edit Video"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteVideo(vid.id)}
                        className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                        title="Delete Video"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Inquiries Tab */}
          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white font-['Outfit']">Client Project Inquiries ({inquiries.length})</h4>
                <span className="text-xs text-slate-400">Received via Contact Form</span>
              </div>

              {inquiries.length === 0 ? (
                <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 text-center text-xs text-slate-400">
                  No inquiries received yet. When visitors fill the contact form, their briefs appear here in real-time.
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs font-bold text-white font-['Outfit']">{inq.name}</div>
                          <div className="text-[11px] text-cyan-400 font-mono">{inq.email}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                            {inq.service}
                          </span>
                          <button
                            onClick={() => deleteInquiry(inq.id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                        {inq.message}
                      </p>

                      <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                        <span>Budget: <strong className="text-slate-300">{inq.budget}</strong></span>
                        <a
                          href={`mailto:${inq.email}?subject=Regarding your video project brief`}
                          className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Mail className="w-3 h-3" />
                          <span>Reply via Email</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 5. Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white font-['Outfit']">Client Reviews & Testimonials ({reviews.length})</h4>
              </div>

              <div className="space-y-3">
                {reviews.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={r.avatar}
                        alt={r.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-800"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">{r.name}</span>
                          <div className="flex items-center">
                            {[...Array(r.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                        </div>
                        <div className="text-[10px] text-slate-400">{r.role} • {r.companyOrChannel}</div>
                        <p className="text-xs text-slate-300 italic mt-1">"{r.text}"</p>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteReview(r.id)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400"
                      title="Delete review"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Add / Edit Video Submodal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white font-['Outfit']">
                {editingVideoId ? 'Edit Portfolio Video' : 'Add New Portfolio Project'}
              </h4>
              <button onClick={() => setShowVideoModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveVideoSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Project Title</label>
                <input
                  type="text"
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  placeholder="e.g. Viral Hook & Sound Design Reel"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={videoCategory}
                    onChange={(e) => setVideoCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  >
                    <option>Reels & Shorts</option>
                    <option>YouTube Long-form</option>
                    <option>Color Grading</option>
                    <option>Commercial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Duration</label>
                  <input
                    type="text"
                    value={videoDuration}
                    onChange={(e) => setVideoDuration(e.target.value)}
                    placeholder="0:45"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Video Stream URL (MP4, YouTube, Drive)</label>
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://commondatastorage.googleapis.com/... or https://youtube.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Thumbnail Image (URL or Upload)</label>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={videoThumbnail}
                    onChange={(e) => setVideoThumbnail(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-semibold flex items-center gap-1.5 border border-slate-700">
                      {isCompressing ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Optimizing...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Thumbnail Photo</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={isCompressing}
                        onChange={handleThumbnailFileUpload}
                        className="hidden"
                      />
                    </label>
                    {videoThumbnail && (
                      <span className="text-[10px] text-slate-400 truncate max-w-[200px]">
                        Preview ready
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Client / Channel</label>
                  <input
                    type="text"
                    value={videoClient}
                    onChange={(e) => setVideoClient(e.target.value)}
                    placeholder="Creator X"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Views Achieved</label>
                  <input
                    type="text"
                    value={videoViews}
                    onChange={(e) => setVideoViews(e.target.value)}
                    placeholder="250K+"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Editing Notes</label>
                <textarea
                  rows={2}
                  value={videoDescription}
                  onChange={(e) => setVideoDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 mt-2"
              >
                <Save className="w-4 h-4" />
                <span>{editingVideoId ? 'Save Video Updates' : 'Add Project to Firestore'}</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
