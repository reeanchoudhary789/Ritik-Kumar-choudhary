import React, { useRef, useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Instagram, 
  Send, 
  Scissors, 
  Upload, 
  Edit3, 
  Save, 
  Check,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { compressAndResizeImage, isPayloadSafeForFirestore } from '../utils/imageUtils';

interface ProfilePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAdmin?: () => void;
}

export const ProfilePhotoModal: React.FC<ProfilePhotoModalProps> = ({
  isOpen,
  onClose,
  onOpenAdmin
}) => {
  const { profile, updateProfileSettings } = usePortfolio();
  const { isOwner, isAdmin } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [newAvatarUrl, setNewAvatarUrl] = useState(profile.avatarUrl);
  const [isCompressing, setIsCompressing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);
    setIsCompressing(true);

    try {
      // Compress and resize image to max 480x480 for ultra-fast load and safe Firestore payload
      const compressedDataUrl = await compressAndResizeImage(file, {
        maxWidth: 480,
        maxHeight: 480,
        quality: 0.85,
        maxSizeBytes: 200 * 1024
      });
      setNewAvatarUrl(compressedDataUrl);
    } catch (err) {
      console.error('Image compression error:', err);
      setErrorMessage(err instanceof Error ? err.message : 'Failed to process image');
    } finally {
      setIsCompressing(false);
      // Reset input value so same file can be chosen again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleSaveDp = async () => {
    setErrorMessage(null);

    if (!isPayloadSafeForFirestore(newAvatarUrl)) {
      setErrorMessage('Image size is too large for database. Please select a smaller photo or upload a web image link.');
      return;
    }

    setIsSaving(true);
    try {
      await updateProfileSettings({ avatarUrl: newAvatarUrl });
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setIsEditing(false);
      }, 1500);
    } catch (err) {
      console.error('Save DP error:', err);
      setErrorMessage('Failed to save DP to Firestore. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl shadow-black text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Scissors className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-['Outfit']">Official Profile Photo (DP)</h3>
              <span className="text-[11px] text-slate-400">
                {profile.name} • {isOwner ? 'Owner Mode' : 'Verified Editor'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* High-Resolution Picture View */}
        <div className="p-6 text-center space-y-5">
          
          {saveSuccess && (
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              <span>DP successfully updated in Firestore database!</span>
            </div>
          )}

          {errorMessage && (
            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center justify-center gap-2 text-left">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="relative inline-block mx-auto">
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/10 mx-auto bg-slate-950 relative">
              <img
                src={isEditing ? newAvatarUrl : profile.avatarUrl}
                alt={profile.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {isCompressing && (
                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-cyan-400 text-xs font-semibold gap-2">
                  <Loader2 className="w-7 h-7 animate-spin" />
                  <span>Optimizing photo...</span>
                </div>
              )}
            </div>

            {/* Verified badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-slate-950 border border-cyan-500/40 text-cyan-400 text-xs font-bold flex items-center gap-1.5 shadow-xl whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 fill-cyan-400 text-slate-950" />
              <span>{isOwner ? 'Verified Owner DP' : 'Verified Video Editor'}</span>
            </div>
          </div>

          <div className="pt-2">
            <h2 className="text-xl font-bold text-white font-['Outfit']">{profile.name}</h2>
            <p className="text-xs text-cyan-400 font-mono font-medium">{profile.tagline}</p>
            <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
              {profile.bio}
            </p>
          </div>

          {/* Owner DP Change Controls */}
          {(isOwner || isAdmin) && (
            <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 space-y-3 text-left">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Owner DP Controls (Firestore)</span>
                </span>
                {!isEditing ? (
                  <button
                    onClick={() => {
                      setNewAvatarUrl(profile.avatarUrl);
                      setIsEditing(true);
                      setErrorMessage(null);
                    }}
                    className="px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-bold flex items-center gap-1 border border-cyan-500/30"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>Change DP</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setErrorMessage(null);
                    }}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                )}
              </div>

              {isEditing && (
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                      New DP Image Link or Local Photo:
                    </label>
                    <input
                      type="text"
                      value={newAvatarUrl}
                      onChange={(e) => setNewAvatarUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isCompressing || isSaving}
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-700"
                    >
                      <Upload className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{isCompressing ? 'Optimizing...' : 'Upload Local Photo'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveDp}
                      disabled={isSaving || isCompressing}
                      className="flex-1 py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20"
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5" />
                          <span>Save New DP</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Social Quick Links */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <a
              href="https://www.instagram.com/chaudharythe_edit/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
            <a
              href="https://t.me/choudharythe_edit"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Telegram</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1 text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            Official Identity Verified
          </span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
