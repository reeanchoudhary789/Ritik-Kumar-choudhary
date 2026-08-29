import React from 'react';
import { Youtube, AlertCircle, X, ExternalLink, Instagram, Send } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface YouTubeNotFoundModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const YouTubeNotFoundModal: React.FC<YouTubeNotFoundModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl shadow-black text-center space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Warning Icon Badge */}
        <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
          <Youtube className="w-8 h-8" />
        </div>

        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-bold uppercase tracking-wider mb-2">
            <AlertCircle className="w-3.5 h-3.5" />
            Notice
          </div>
          <h3 className="text-xl font-bold text-white font-['Outfit']">
            YouTube User Not Found
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            The YouTube channel for <strong className="text-white">@chaudharythe_edit</strong> is currently not active or found.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Please connect with Ritik directly on his active <span className="text-pink-400 font-semibold">Instagram</span> or <span className="text-sky-400 font-semibold">Telegram</span> channel below:
          </p>
        </div>

        {/* Action Buttons to active platforms */}
        <div className="space-y-2.5 pt-2">
          <a
            href={PROFILE_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-pink-500/20 transition-transform active:scale-98"
          >
            <Instagram className="w-4 h-4" />
            <span>Open Instagram (@chaudharythe_edit)</span>
            <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-75" />
          </a>

          <a
            href={PROFILE_INFO.socials.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 transition-transform active:scale-98"
          >
            <Send className="w-4 h-4" />
            <span>Join Telegram Channel</span>
            <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-75" />
          </a>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
};
