import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  addDoc, 
  query, 
  where 
} from 'firebase/firestore';
import { 
  db, 
  handleFirestoreError, 
  OperationType 
} from '../lib/firebase';
import { useAuth } from './AuthContext';
import { isPayloadSafeForFirestore } from '../utils/imageUtils';
import { 
  PROFILE_INFO, 
  EDIT_PROJECTS, 
  TESTIMONIALS
} from '../data/portfolioData';
import { EditProject, Testimonial, Inquiry } from '../types';

export interface SiteProfileSettings {
  avatarUrl: string;
  name: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  whatsappLink: string;
  location: string;
  introVideoUrl: string;
  introVideoTitle: string;
  updatedAt: string;
  updatedBy?: string;
}

export type FirestoreVideoItem = EditProject;

export interface FirestoreReviewItem extends Testimonial {
  userId?: string;
  status?: 'approved' | 'pending';
  createdAt?: string;
}

export interface FirestoreInquiryItem extends Inquiry {
  userId?: string;
  status?: 'new' | 'reviewed' | 'contacted';
  createdAt?: string;
}

interface PortfolioContextType {
  profile: SiteProfileSettings;
  videos: EditProject[];
  reviews: Testimonial[];
  inquiries: FirestoreInquiryItem[];
  bookmarks: string[]; // List of video IDs saved by current user
  loading: boolean;
  // Admin Operations
  updateProfileSettings: (settings: Partial<SiteProfileSettings>) => Promise<void>;
  addVideo: (video: Omit<EditProject, 'id'>) => Promise<void>;
  updateVideo: (id: string, video: Partial<EditProject>) => Promise<void>;
  deleteVideo: (id: string) => Promise<void>;
  // Review & Inquiry Operations
  addReview: (review: Omit<Testimonial, 'id'>) => Promise<void>;
  submitReview: (review: Omit<Testimonial, 'id'>) => Promise<void>;
  approveReview: (id: string) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  submitInquiry: (inquiry: Omit<Inquiry, 'id'>) => Promise<void>;
  deleteInquiry: (id: string) => Promise<void>;
  // Bookmark Operations
  toggleBookmark: (videoId: string, videoTitle?: string, videoCategory?: string) => Promise<void>;
  isBookmarked: (videoId: string) => boolean;
}

const defaultProfile: SiteProfileSettings = {
  avatarUrl: PROFILE_INFO.defaultAvatar,
  name: PROFILE_INFO.name,
  tagline: PROFILE_INFO.tagline,
  bio: PROFILE_INFO.bio,
  email: PROFILE_INFO.email,
  phone: PROFILE_INFO.phone,
  whatsappLink: PROFILE_INFO.whatsappLink,
  location: PROFILE_INFO.location,
  introVideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  introVideoTitle: "Ritik's Introduction & Video Editing Showreel",
  updatedAt: new Date().toISOString()
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, isAdmin } = useAuth();
  
  const [profile, setProfile] = useState<SiteProfileSettings>(() => {
    try {
      const saved = localStorage.getItem('ritik_cached_profile');
      return saved ? JSON.parse(saved) : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [videos, setVideos] = useState<EditProject[]>(() => {
    return EDIT_PROJECTS.map(w => ({
      ...w,
      thumbnailUrl: w.thumbnail
    }));
  });

  const [reviews, setReviews] = useState<Testimonial[]>(() => {
    return TESTIMONIALS;
  });

  const [inquiries, setInquiries] = useState<FirestoreInquiryItem[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // 1. Listen to Profile Settings in Firestore
  useEffect(() => {
    const profileDocRef = doc(db, 'settings', 'profile');
    const unsub = onSnapshot(profileDocRef, (snap) => {
      if (snap.exists()) {
        const data = snap.data() as SiteProfileSettings;
        setProfile(data);
        try {
          localStorage.setItem('ritik_cached_profile', JSON.stringify(data));
        } catch (e) {
          // ignore storage errors
        }
      } else if (isAdmin) {
        // Bootstrap initial profile document
        setDoc(profileDocRef, defaultProfile).catch(() => {});
      }
    }, (error) => {
      console.warn('Profile settings snapshot error:', error);
    });

    return () => unsub();
  }, [isAdmin]);

  // 2. Listen to Portfolio Videos in Firestore
  useEffect(() => {
    const videosColRef = collection(db, 'portfolioVideos');
    const unsub = onSnapshot(videosColRef, (snapshot) => {
      if (!snapshot.empty) {
        const list: EditProject[] = snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            title: data.title || '',
            category: data.category || 'reels',
            client: data.client || 'Client',
            platform: data.platform || 'Instagram',
            views: data.views || '',
            retention: data.retention || '',
            thumbnail: data.thumbnail || data.thumbnailUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
            thumbnailUrl: data.thumbnailUrl || data.thumbnail || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
            videoUrl: data.videoUrl || '',
            duration: data.duration || '0:45',
            tags: Array.isArray(data.tags) ? data.tags : typeof data.tags === 'string' ? data.tags.split(',').map((s: string) => s.trim()) : ['Video Editing'],
            software: Array.isArray(data.software) ? data.software : ['Premiere Pro'],
            description: data.description || '',
            beforeImage: data.beforeImage || undefined,
            afterImage: data.afterImage || undefined,
            highlightMetric: data.highlightMetric || 'Viral Edit'
          };
        });
        setVideos(list);
      } else if (isAdmin && snapshot.empty) {
        // Seed default works if collection is newly created
        EDIT_PROJECTS.forEach(w => {
          setDoc(doc(videosColRef, String(w.id)), {
            ...w,
            createdAt: new Date().toISOString()
          }).catch(() => {});
        });
      }
    }, (error) => {
      console.warn('Portfolio videos snapshot error:', error);
    });

    return () => unsub();
  }, [isAdmin]);

  // 3. Listen to Reviews
  useEffect(() => {
    const reviewsColRef = collection(db, 'reviews');
    const unsub = onSnapshot(reviewsColRef, (snapshot) => {
      if (!snapshot.empty) {
        const firestoreList: Testimonial[] = snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name || 'Anonymous',
            role: data.role || 'Creator',
            companyOrChannel: data.companyOrChannel || '',
            avatar: data.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
            text: data.text || '',
            rating: data.rating || 5,
            projectType: data.projectType || 'Video Editing',
            featured: data.featured ?? true,
            location: data.location || 'India',
            verifiedIndia: data.verifiedIndia ?? true
          };
        });

        // Merge newly submitted reviews at the top with the comprehensive 100+ Indian reviews dataset
        const customMap = new Map(firestoreList.map(r => [r.id, r]));
        const combined = [...firestoreList];
        TESTIMONIALS.forEach(t => {
          if (!customMap.has(t.id)) {
            combined.push(t);
          }
        });
        setReviews(combined);
      } else {
        setReviews(TESTIMONIALS);
      }
    }, (error) => {
      console.warn('Reviews snapshot error, using local 100+ database:', error);
      setReviews(TESTIMONIALS);
    });

    return () => unsub();
  }, [isAdmin]);

  // 4. Listen to Inquiries (if Admin)
  useEffect(() => {
    if (!isAdmin) {
      setInquiries([]);
      return;
    }
    const inqColRef = collection(db, 'inquiries');
    const unsub = onSnapshot(inqColRef, (snapshot) => {
      const list: FirestoreInquiryItem[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as FirestoreInquiryItem));
      setInquiries(list.sort((a, b) => ((b.createdAt || '') > (a.createdAt || '') ? 1 : -1)));
    }, (error) => {
      console.warn('Inquiries snapshot error:', error);
    });

    return () => unsub();
  }, [isAdmin]);

  // 5. Listen to User Bookmarks
  useEffect(() => {
    if (!currentUser) {
      setBookmarks([]);
      setLoading(false);
      return;
    }
    const bookmarksColRef = collection(db, 'bookmarks');
    const q = query(bookmarksColRef, where('userId', '==', currentUser.uid));
    const unsub = onSnapshot(q, (snapshot) => {
      const videoIds = snapshot.docs.map(doc => doc.data().videoId as string);
      setBookmarks(videoIds);
      setLoading(false);
    }, (error) => {
      console.warn('Bookmarks snapshot error:', error);
      setLoading(false);
    });

    return () => unsub();
  }, [currentUser]);

  // Admin Actions
  const updateProfileSettings = async (newSettings: Partial<SiteProfileSettings>) => {
    if (newSettings.avatarUrl && !isPayloadSafeForFirestore(newSettings.avatarUrl)) {
      throw new Error('Avatar image size exceeds safe database limits (max 500 KB). Please select an optimized image.');
    }

    const updated: SiteProfileSettings = {
      ...profile,
      ...newSettings,
      updatedAt: new Date().toISOString(),
      updatedBy: currentUser?.uid || 'admin'
    };
    try {
      await setDoc(doc(db, 'settings', 'profile'), updated);
      setProfile(updated);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'settings/profile');
    }
  };

  const addVideo = async (video: Omit<EditProject, 'id'>) => {
    try {
      const docRef = await addDoc(collection(db, 'portfolioVideos'), {
        ...video,
        createdAt: new Date().toISOString()
      });
      console.log('Video added with ID:', docRef.id);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'portfolioVideos');
    }
  };

  const updateVideo = async (id: string, video: Partial<EditProject>) => {
    try {
      await updateDoc(doc(db, 'portfolioVideos', id), {
        ...video,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `portfolioVideos/${id}`);
    }
  };

  const deleteVideo = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'portfolioVideos', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `portfolioVideos/${id}`);
    }
  };

  // Review actions
  const submitReview = async (review: Omit<Testimonial, 'id'>) => {
    try {
      await addDoc(collection(db, 'reviews'), {
        ...review,
        userId: currentUser?.uid || 'guest',
        status: 'approved',
        createdAt: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'reviews');
    }
  };

  const addReview = submitReview;

  const approveReview = async (id: string) => {
    try {
      await updateDoc(doc(db, 'reviews', id), { status: 'approved' });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reviews/${id}`);
    }
  };

  const deleteReview = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'reviews', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
    }
  };

  // Inquiry actions
  const submitInquiry = async (inquiry: Omit<Inquiry, 'id'>) => {
    try {
      await addDoc(collection(db, 'inquiries'), {
        ...inquiry,
        userId: currentUser?.uid || 'guest',
        status: 'new',
        createdAt: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'inquiries');
    }
  };

  const deleteInquiry = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'inquiries', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `inquiries/${id}`);
    }
  };

  // Bookmark actions
  const toggleBookmark = async (videoId: string, videoTitle?: string, videoCategory?: string) => {
    if (!currentUser) return;
    const bookmarkDocId = `${currentUser.uid}_${videoId}`;
    const bookmarkDocRef = doc(db, 'bookmarks', bookmarkDocId);

    if (bookmarks.includes(videoId)) {
      try {
        await deleteDoc(bookmarkDocRef);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `bookmarks/${bookmarkDocId}`);
      }
    } else {
      try {
        await setDoc(bookmarkDocRef, {
          userId: currentUser.uid,
          videoId,
          videoTitle: videoTitle || '',
          videoCategory: videoCategory || '',
          createdAt: new Date().toISOString()
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `bookmarks/${bookmarkDocId}`);
      }
    }
  };

  const isBookmarked = (videoId: string) => {
    return bookmarks.includes(videoId);
  };

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        videos,
        reviews,
        inquiries,
        bookmarks,
        loading,
        updateProfileSettings,
        addVideo,
        updateVideo,
        deleteVideo,
        addReview,
        submitReview,
        approveReview,
        deleteReview,
        submitInquiry,
        deleteInquiry,
        toggleBookmark,
        isBookmarked
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = (): PortfolioContextType => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
