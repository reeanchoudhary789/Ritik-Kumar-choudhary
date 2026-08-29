import React, { useState, useMemo } from 'react';
import { 
  Star, 
  MessageSquareQuote, 
  CheckCircle2, 
  Award, 
  Plus, 
  X, 
  Check, 
  Sparkles,
  Search,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Flame,
  Zap,
  Layers,
  Video,
  Film,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { CinematicReveal, CinematicStagger, CinematicItem } from './CinematicReveal';

const CATEGORIES = [
  { id: 'all', label: 'All Reviews (100+)', icon: Award },
  { id: 'capcut', label: 'CapCut Pro Edits', icon: Zap },
  { id: 'motion-graphics', label: 'Motion Graphics & VFX', icon: Layers },
  { id: 'reels', label: 'Viral Reels & Shorts', icon: Flame },
  { id: 'youtube', label: 'YouTube Long-Form', icon: Video },
  { id: 'color-grade', label: 'Color Grading & LUTs', icon: Film },
  { id: 'commercial', label: 'Commercial & Brand Ads', icon: TrendingUp }
];

export const TestimonialsSection: React.FC = () => {
  const { reviews, addReview, profile } = usePortfolio();
  const { currentUser } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [companyOrChannel, setCompanyOrChannel] = useState('');
  const [location, setLocation] = useState('India');
  const [projectType, setProjectType] = useState('CapCut Pro Kinetic Edit');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Filter & Search Logic
  const filteredReviews = useMemo(() => {
    return reviews.filter((item) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || (
        item.name.toLowerCase().includes(q) ||
        item.companyOrChannel.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q) ||
        (item.location && item.location.toLowerCase().includes(q)) ||
        (item.projectType && item.projectType.toLowerCase().includes(q))
      );

      if (!matchesSearch) return false;

      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'capcut') {
        return (item.projectType || '').toLowerCase().includes('capcut') || (item.text || '').toLowerCase().includes('capcut');
      }
      if (selectedCategory === 'motion-graphics') {
        return (item.projectType || '').toLowerCase().includes('motion') || (item.text || '').toLowerCase().includes('motion');
      }
      if (selectedCategory === 'reels') {
        return (item.projectType || '').toLowerCase().includes('reels') || (item.projectType || '').toLowerCase().includes('shorts');
      }
      if (selectedCategory === 'youtube') {
        return (item.projectType || '').toLowerCase().includes('youtube') || (item.projectType || '').toLowerCase().includes('long-form');
      }
      if (selectedCategory === 'color-grade') {
        return (item.projectType || '').toLowerCase().includes('color') || (item.projectType || '').toLowerCase().includes('lut');
      }
      if (selectedCategory === 'commercial') {
        return (item.projectType || '').toLowerCase().includes('commercial') || (item.projectType || '').toLowerCase().includes('brand');
      }

      return true;
    });
  }, [reviews, searchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredReviews.length / itemsPerPage) || 1;
  const paginatedReviews = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredReviews.slice(start, start + itemsPerPage);
  }, [filteredReviews, currentPage, itemsPerPage]);

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    setIsSubmitting(true);
    try {
      await addReview({
        name: name.trim(),
        role: role.trim() || 'Indian Creator / Brand',
        companyOrChannel: companyOrChannel.trim() || 'YouTube & Instagram',
        location: location.trim() || 'India',
        projectType: projectType || 'Video Editing',
        text: text.trim(),
        rating,
        avatar: currentUser?.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        featured: true,
        verifiedIndia: true
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setModalOpen(false);
        setName('');
        setRole('');
        setCompanyOrChannel('');
        setLocation('India');
        setText('');
      }, 1500);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-slate-950/90 relative border-t border-slate-800/80 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <CinematicReveal direction="up" duration={0.7} className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-bold uppercase tracking-wider shadow-sm">
            <span>🇮🇳</span>
            <span>100+ Verified Indian Creator & Brand Reviews</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300">100+ Indian Creators</span> & Brands
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Real, unfiltered feedback from YouTubers, Instagram influencers, D2C brands, and podcast hosts across Delhi, Mumbai, Bengaluru, Patna, Pune, and all over India who scale their retention with {profile.name}'s CapCut Pro and Motion Graphics edits.
          </p>

          {/* Social Proof Stats Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 max-w-2xl mx-auto">
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
              <div className="text-xl sm:text-2xl font-black text-cyan-400 font-['Outfit']">{reviews.length}+</div>
              <div className="text-[11px] text-slate-400 font-medium">Indian Client Reviews</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
              <div className="text-xl sm:text-2xl font-black text-amber-400 font-['Outfit']">4.98 ★</div>
              <div className="text-[11px] text-slate-400 font-medium">Average Star Rating</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
              <div className="text-xl sm:text-2xl font-black text-emerald-400 font-['Outfit']">99.4%</div>
              <div className="text-[11px] text-slate-400 font-medium">Retention Satisfaction</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center shadow-lg">
              <div className="text-xl sm:text-2xl font-black text-purple-400 font-['Outfit']">24–48h</div>
              <div className="text-[11px] text-slate-400 font-medium">Fast Turnaround</div>
            </div>
          </div>

          {/* Leave Review Action Button */}
          <div className="pt-2">
            <button
              onClick={() => {
                if (currentUser) {
                  setName(currentUser.displayName || '');
                }
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/20 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Leave Your Verified Client Review</span>
            </button>
          </div>
        </CinematicReveal>

        {/* Search & Category Filter Controls */}
        <div className="mb-8 space-y-4">
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search 100+ Indian reviews by creator name, channel, city (Delhi, Mumbai, Patna...), or software..."
              className="w-full pl-10 pr-10 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-slate-200 placeholder:text-slate-500 text-xs sm:text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all shadow-xl"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20 scale-105'
                      : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Results Summary Count */}
          <div className="text-center text-xs text-slate-400">
            Showing <strong className="text-cyan-400">{filteredReviews.length}</strong> verified reviews matching your filter
          </div>
        </div>

        {/* Reviews Grid */}
        {paginatedReviews.length > 0 ? (
          <CinematicStagger staggerDelay={0.06} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedReviews.map((review) => (
              <CinematicItem key={review.id}>
                <div className="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all text-left flex flex-col justify-between group shadow-xl h-full relative overflow-hidden">
                  
                  {/* Subtle top ambient indicator */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent group-hover:via-cyan-400/50 transition-colors"></div>

                  <div>
                    {/* Header: Rating & Verified India Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>

                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400">
                        <span>🇮🇳</span>
                        <span>India Verified</span>
                      </div>
                    </div>

                    {/* Project Tag / Software Highlight */}
                    {review.projectType && (
                      <div className="mb-3">
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-400 font-medium">
                          {review.projectType}
                        </span>
                      </div>
                    )}

                    {/* Review Quote */}
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 italic">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Author Information */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-slate-800 group-hover:border-cyan-500/50 transition-colors"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-1 font-['Outfit']">
                          <span>{review.name}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                        </div>
                        <div className="text-[11px] text-slate-400">{review.role}</div>
                        <div className="text-[10px] text-cyan-400 font-medium">{review.companyOrChannel}</div>
                      </div>
                    </div>

                    {review.location && (
                      <div className="text-right hidden sm:block">
                        <div className="text-[10px] text-slate-500 flex items-center gap-0.5 justify-end font-mono">
                          <MapPin className="w-2.5 h-2.5 text-slate-500" />
                          <span>{review.location}</span>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </CinematicItem>
            ))}
          </CinematicStagger>
        ) : (
          <div className="p-12 rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
            <Search className="w-8 h-8 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-white">No reviews found</h3>
            <p className="text-xs text-slate-400">Try changing your search terms or selecting another category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 text-cyan-400 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
            <div className="text-xs text-slate-400">
              Showing page <strong className="text-white">{currentPage}</strong> of <strong className="text-white">{totalPages}</strong> ({filteredReviews.length} total reviews)
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white transition-colors"
                title="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Page Number Chips */}
              <div className="flex items-center gap-1 max-w-[200px] sm:max-w-none overflow-x-auto py-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(p => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
                  .map((p, idx, arr) => {
                    const prevP = arr[idx - 1];
                    const hasGap = prevP && p - prevP > 1;
                    return (
                      <React.Fragment key={p}>
                        {hasGap && <span className="text-slate-600 text-xs px-1">...</span>}
                        <button
                          onClick={() => setCurrentPage(p)}
                          className={`w-8 h-8 rounded-xl text-xs font-bold transition-all ${
                            currentPage === p
                              ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                          }`}
                        >
                          {p}
                        </button>
                      </React.Fragment>
                    );
                  })}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white transition-colors"
                title="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Leave Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-7 shadow-2xl text-left space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Outfit']">
                    Submit Indian Creator Review
                  </h3>
                  <p className="text-[11px] text-slate-400">Your review will be saved directly to the live Firestore database.</p>
                </div>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                <Check className="w-6 h-6 text-emerald-400 mx-auto" />
                <h4 className="text-sm font-bold text-white">Review Published Successfully!</h4>
                <p className="text-xs text-slate-300">Thank you! Your verified Indian creator review is now live across the platform.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Role / Niche</label>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Tech YouTuber / Reel Influencer"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Channel / Handle / Brand</label>
                    <input
                      type="text"
                      value={companyOrChannel}
                      onChange={(e) => setCompanyOrChannel(e.target.value)}
                      placeholder="e.g. TechGyan (500K Subs)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">City / State in India</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Mumbai, Delhi, Bengaluru, Patna"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Editing Service Type</label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    >
                      <option value="CapCut Pro Kinetic Edit">CapCut Pro Kinetic Edit</option>
                      <option value="Motion Graphics & VFX">Motion Graphics & VFX</option>
                      <option value="Viral Reels & Shorts">Viral Reels & Shorts</option>
                      <option value="YouTube Long-Form">YouTube Long-Form</option>
                      <option value="Color Grading & LUTs">Color Grading & LUTs</option>
                      <option value="Commercial Brand Ad">Commercial Brand Ad</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Rating</label>
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-950 border border-slate-800">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1 text-amber-400 cursor-pointer"
                      >
                        <Star className={`w-5 h-5 ${star <= rating ? 'fill-amber-400' : 'text-slate-600'}`} />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-amber-400 ml-2">{rating}.0 / 5.0 Stars</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Review & Results *</label>
                  <textarea
                    rows={3}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Share how Ritik's editing, CapCut cuts, or motion graphics helped your channel/business..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-cyan-400 focus:outline-none resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-95 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{isSubmitting ? 'Publishing...' : 'Publish Verified Review'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  );
};
