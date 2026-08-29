import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroductionVideoSection } from './components/IntroductionVideoSection';
import { AboutSection } from './components/AboutSection';
import { EditingStudio } from './components/EditingStudio';
import { SkillsTechStack } from './components/SkillsTechStack';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProfilePhotoModal } from './components/ProfilePhotoModal';
import { YouTubeNotFoundModal } from './components/YouTubeNotFoundModal';
import { AuthModal } from './components/AuthModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { MessageSquare, Scissors, Instagram, Send, Play, ShieldCheck, User } from 'lucide-react';
import { useAuth } from './context/AuthContext';

function PortfolioAppContent() {
  const { profile } = usePortfolio();
  const { isOwner, isAdmin, currentUser } = useAuth();

  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [youtubeModalOpen, setYoutubeModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Track active section for navbar highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'intro-video', 'about', 'portfolio', 'skills', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top Navbar */}
      <Navbar
        onOpenPhotoModal={() => setPhotoModalOpen(true)}
        onYouTubeClick={() => setYoutubeModalOpen(true)}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onOpenAdminModal={() => setAdminModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <HeroSection
          onOpenPhotoModal={() => setPhotoModalOpen(true)}
          onYouTubeClick={() => setYoutubeModalOpen(true)}
        />

        {/* Introduction Video Showcase Section */}
        <IntroductionVideoSection
          onOpenPhotoModal={() => setPhotoModalOpen(true)}
          onYouTubeClick={() => setYoutubeModalOpen(true)}
        />
        
        {/* About Ritik */}
        <AboutSection />
        
        {/* Video Portfolio / Works */}
        <EditingStudio />
        
        {/* Software & Skills Arsenal */}
        <SkillsTechStack />
        
        {/* Testimonials / Social Proof */}
        <TestimonialsSection />
        
        {/* Direct Contact & Socials */}
        <ContactSection
          onYouTubeClick={() => setYoutubeModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenPhotoModal={() => setPhotoModalOpen(true)}
        onYouTubeClick={() => setYoutubeModalOpen(true)}
      />

      {/* Profile Photo Lightbox & Quick DP Change Modal */}
      <ProfilePhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* YouTube Not Found Notice Modal */}
      <YouTubeNotFoundModal
        isOpen={youtubeModalOpen}
        onClose={() => setYoutubeModalOpen(false)}
      />

      {/* Google User Auth & Profile Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Admin Dashboard Control Center Modal */}
      <AdminDashboardModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />

      {/* Mobile Floating Quick Action Dock */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between gap-2 p-2 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-800 shadow-2xl shadow-black/80">
        <button
          onClick={() => setPhotoModalOpen(true)}
          className="py-2 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-xs font-semibold text-slate-200 flex items-center justify-center gap-1.5 border border-slate-700/50"
          title="Profile DP"
        >
          <img
            src={profile.avatarUrl}
            alt="DP"
            className="w-5 h-5 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <span>DP</span>
        </button>

        {isAdmin ? (
          <button
            onClick={() => setAdminModalOpen(true)}
            className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 text-xs font-bold flex items-center justify-center"
            title="Admin Studio"
          >
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
          </button>
        ) : (
          <button
            onClick={() => setAuthModalOpen(true)}
            className="p-2.5 rounded-xl bg-slate-800/80 text-cyan-400 border border-slate-700/50 text-xs font-bold flex items-center justify-center"
            title="Google Account"
          >
            <User className="w-4 h-4" />
          </button>
        )}

        <a
          href="#intro-video"
          className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-bold flex items-center justify-center"
          title="Intro Video"
        >
          <Play className="w-4 h-4 fill-cyan-400" />
        </a>

        <a
          href="https://www.instagram.com/chaudharythe_edit/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/30 text-xs font-bold flex items-center justify-center"
          title="Instagram"
        >
          <Instagram className="w-4 h-4" />
        </a>

        <a
          href="https://t.me/choudharythe_edit"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-bold flex items-center justify-center"
          title="Telegram"
        >
          <Send className="w-4 h-4" />
        </a>

        <a
          href={profile.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1 shadow-lg shadow-cyan-500/20"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <PortfolioAppContent />
      </PortfolioProvider>
    </AuthProvider>
  );
}
