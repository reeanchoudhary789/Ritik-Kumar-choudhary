import profileDp from '../assets/images/ritik_profile_dp_1787918767197.jpg';
import editingSuiteImg from '../assets/images/video_editing_suite_1787918803415.jpg';
import { EditProject, SkillItem, Testimonial } from '../types';
import { INDIAN_REVIEWS_DATABASE } from './indianReviewsData';

export const PROFILE_INFO = {
  name: "Ritik Kumar Choudhary",
  shortName: "Ritik",
  handle: "@chaudharythe_edit",
  tagline: "Cinematic Video Editor, CapCut Pro Specialist & Motion Graphics Designer",
  bio: "Hi, I'm Ritik Kumar Choudhary. I craft high-retention viral reels in CapCut Pro & Premiere Pro, cinematic YouTube videos, custom After Effects motion graphics, master sound design, and Hollywood DaVinci Resolve color grading for top Indian and international creators.",
  email: "reeanchoudhary9973417255@gmail.com",
  phone: "+91 99734 17255",
  whatsappLink: "https://wa.me/919973417255",
  location: "India (Available Worldwide for Projects)",
  experienceEditing: "1.5+ Years",
  totalViewsGenerated: "5,000+",
  projectsCompleted: "100+ Indian & Global Projects",
  clientSatisfaction: "99.4%",
  defaultAvatar: profileDp,
  heroEditingImg: editingSuiteImg,
  status: "Available for Video Editing, CapCut Reels & Motion Graphics Projects",
  socials: {
    instagram: "https://www.instagram.com/chaudharythe_edit?igsi=MWZ4d3gydHR4aTFkNQ==",
    telegram: "https://t.me/boost/choudharythe_edit",
    youtube: "#youtube-not-found"
  }
};

export const EDIT_CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'motion-graphics', label: 'Motion Graphics & VFX' },
  { id: 'capcut', label: 'CapCut Pro Viral Cuts' },
  { id: 'reels', label: 'Viral Shorts & Reels' },
  { id: 'youtube', label: 'YouTube Long-Form' },
  { id: 'color-grade', label: 'Color Grading & LUTs' },
  { id: 'commercial', label: 'Commercial & Brand Ads' }
];

export const EDIT_PROJECTS: EditProject[] = [
  {
    id: "proj-mg-1",
    title: "3D Kinetic Motion Graphics & Animated Explainer",
    category: "motion-graphics",
    client: "Fintech & EdTech Bharat",
    platform: "YouTube & Instagram",
    views: "5,300 Views",
    retention: "89% Retention",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    duration: "1:15",
    tags: ["After Effects", "3D Typography", "Kinetic Callouts", "SFX Sync"],
    software: ["Adobe After Effects", "Premiere Pro", "Illustrator"],
    description: "Custom 3D kinetic typography, animated infographic charts, isometric device mockups, and layered swoosh sound design.",
    highlightMetric: "Custom Motion VFX",
    isFeatured: true
  },
  {
    id: "proj-capcut-1",
    title: "CapCut Pro Viral Speed-Ramping & Beat Sync",
    category: "capcut",
    client: "Fashion & Lifestyle Creator",
    platform: "Instagram Reels & TikTok",
    views: "5,450 Views",
    retention: "92% Retention",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=80",
    duration: "0:38",
    tags: ["CapCut Pro", "Optical Flow Slow-Mo", "3D Zoom", "Beat Matching"],
    software: ["CapCut Pro (PC & Mobile)", "After Effects"],
    description: "Viral CapCut Pro editing with precision optical flow velocity curves, 3D smooth zooms, kinetic animated captions, and bass drops.",
    highlightMetric: "CapCut Pro Master",
    isFeatured: true
  },
  {
    id: "proj-1",
    title: "High-Retention Documentary Reel Series",
    category: "reels",
    client: "Creator Network India",
    platform: "Instagram & Shorts",
    views: "5,200 Views",
    retention: "84% Retention",
    thumbnail: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=800&auto=format&fit=crop&q=80",
    duration: "0:52",
    tags: ["Fast Pacing", "Motion Graphics", "CapCut", "Sound Design"],
    software: ["Premiere Pro", "CapCut Pro", "After Effects"],
    description: "Dynamic fast-paced editing with custom kinetic captions, sound effects pacing, and attention-grabbing first 3 seconds hook.",
    highlightMetric: "5,000+ Views",
    isFeatured: true
  },
  {
    id: "proj-2",
    title: "Cinematic Studio & Creator VLOG Master",
    category: "youtube",
    client: "Media & Tech Channel",
    platform: "YouTube",
    views: "5,100 Views",
    retention: "62% (18 min)",
    thumbnail: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&auto=format&fit=crop&q=80",
    duration: "18:24",
    tags: ["Story Arc", "Multi-cam Cut", "Color Grade", "B-roll Weaving"],
    software: ["DaVinci Resolve", "Premiere Pro", "Photoshop"],
    description: "Long-form narrative pacing, multi-angle camera cutting, dynamic lower thirds, and atmospheric audio score enhancement.",
    highlightMetric: "5.1K Views",
    isFeatured: true
  },
  {
    id: "proj-3",
    title: "Teal & Orange Hollywood Cinema Grade",
    category: "color-grade",
    client: "Luxury Lifestyle Brand",
    platform: "Commercial",
    views: "5,000 Views",
    retention: "91% Completion",
    thumbnail: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&auto=format&fit=crop&q=80",
    beforeImage: "https://images.unsplash.com/photo-1508919801845-fc2ae1bc2a28?w=800&auto=format&fit=crop&q=80",
    afterImage: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&auto=format&fit=crop&q=80",
    duration: "1:30",
    tags: ["Node Color Correction", "Skin Tone Isolation", "Film Grain", "HDR Pass"],
    software: ["DaVinci Resolve Studio", "FilmConvert", "Dehancer"],
    description: "Transforming flat log gamma RAW footage into rich cinematic depth with pristine skin tones and custom shadow rolloff.",
    highlightMetric: "100% Custom LUT",
    isFeatured: true
  },
  {
    id: "proj-5",
    title: "High-Energy Commercial Teaser & Launch",
    category: "commercial",
    client: "D2C Apparel & Gear India",
    platform: "Brand Launch",
    views: "5,400 Views",
    retention: "88% Completion",
    thumbnail: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&auto=format&fit=crop&q=80",
    duration: "0:60",
    tags: ["Speed Ramping", "Glitch Transitions", "Sub-bass Mastering", "Hype Cut"],
    software: ["CapCut Pro", "Premiere Pro", "After Effects"],
    description: "High-octane commercial pacing with dynamic match cuts, whip transitions, and sub-bass sound design synced with visual beats.",
    highlightMetric: "5.4K Views",
    isFeatured: false
  },
  {
    id: "proj-6",
    title: "Documentary Masterclass Video Edit",
    category: "youtube",
    client: "Education Channel India",
    platform: "YouTube",
    views: "4,900 Views",
    retention: "58% (32 min)",
    thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80",
    duration: "32:10",
    tags: ["Documentary Pacing", "Custom Infographics", "Studio Sound Clean", "Chapters"],
    software: ["Premiere Pro", "After Effects", "Photoshop"],
    description: "Deep narrative pacing, custom animated infographics, chapter structure, and pristine studio voice enhancement.",
    highlightMetric: "4.9K Views",
    isFeatured: false
  }
];

export const SKILLS_LIST: SkillItem[] = [
  { 
    name: "CapCut Pro (PC & Mobile Master)", 
    category: "editing", 
    level: 98, 
    experience: "1.5+ Years", 
    iconName: "Zap", 
    description: "Velocity speed-ramping, 3D smooth zoom effects, auto-kinetic subtitles, trending audio beat matching, and optical flow slow motion." 
  },
  { 
    name: "Motion Graphics & 3D Typography", 
    category: "editing", 
    level: 95, 
    experience: "1.5+ Years", 
    iconName: "Layers", 
    description: "Adobe After Effects 3D kinetic typography, animated infographic charts, custom lower-thirds, rotoscoping, HUD overlays, and logo animations." 
  },
  { 
    name: "Adobe Premiere Pro CC", 
    category: "editing", 
    level: 98, 
    experience: "1.5+ Years", 
    iconName: "Video", 
    description: "Timeline pacing, multi-track audio sync, proxy workflows, dynamic trimming, multi-cam editing, and 4K ProRes exports." 
  },
  { 
    name: "DaVinci Resolve Studio", 
    category: "editing", 
    level: 92, 
    experience: "1.5+ Years", 
    iconName: "Film", 
    description: "Node-based color grading, color space transform, RAW profile grading, cinematic skin tone correction, and HDR mastering." 
  },
  { 
    name: "Sound Design & Foley FX", 
    category: "editing", 
    level: 92, 
    experience: "1.5+ Years", 
    iconName: "Music", 
    description: "Layered impact whooshes, risers, vocal EQ enhancement, noise reduction, sub-bass drops, and rhythm synchronization." 
  },
  { 
    name: "High-CTR Cover Thumbnails", 
    category: "editing", 
    level: 90, 
    experience: "1+ Year", 
    iconName: "Sparkles", 
    description: "Photoshop YouTube thumbnails with visual facial contrast, title cards, color pop, and high click-through design." 
  }
];

export const TESTIMONIALS: Testimonial[] = INDIAN_REVIEWS_DATABASE;

export const FAQS = [
  {
    q: "Do you edit with CapCut Pro and create custom Motion Graphics?",
    a: "Yes, absolutely! I specialize in CapCut Pro (both PC and Mobile workflows) for viral speed-ramping, trending velocity cuts, 3D zooms, and beat-synced reels. For advanced motion graphics, I use Adobe After Effects to design custom 3D kinetic typography, animated charts, logo reveals, and HUD overlays."
  },
  {
    q: "What other editing software does Ritik use?",
    a: "Alongside CapCut Pro and After Effects, I use Adobe Premiere Pro CC for long-form narrative pacing, DaVinci Resolve Studio for Hollywood color grading, Adobe Audition/iZotope RX for audio cleaning, and Photoshop for thumbnails."
  },
  {
    q: "How can I send my raw footage for editing?",
    a: "You can easily upload your raw footage via Google Drive, Dropbox, Frame.io, or WeTransfer and share the link via WhatsApp (+91 99734 17255) or email."
  },
  {
    q: "What is your typical turnaround time?",
    a: "Shorts and Reels are usually delivered within 24–48 hours. Long-form YouTube edits and commercial projects take 2–4 business days."
  },
  {
    q: "How do I contact Ritik directly for work?",
    a: "You can message me directly on WhatsApp (+91 99734 17255), Instagram (@chaudharythe_edit), Telegram (@choudharythe_edit), or email reeanchoudhary9973417255@gmail.com."
  }
];

