import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  INITIAL_CANDIDATES,
  INITIAL_CONTACTS,
  INITIAL_CONVERSATIONS,
  INITIAL_JOBS,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_PRIVACY,
  INITIAL_PRODUCTS,
  INITIAL_PROFILE,
  INITIAL_SECURITY,
} from "../data/demoData";
import {
  addCommentToPost,
  addToCart,
  calculateCartSummary,
  createOrOpenConversation,
  createSocialPost,
  formatCurrencyTRY,
  markConversationRead,
  sendMessageToConversation,
  toggleIdInList,
  togglePostLike,
  updateCartQuantity,
} from "./appLogic";
import {
  CandidateProfile,
  CartEntry,
  ContactPerson,
  Conversation,
  JobApplication,
  JobListing,
  MarketCategory,
  NotificationSettings,
  PrivacySettings,
  ProductItem,
  SecuritySettings,
  SocialPost,
  UserProfile,
} from "../types/app";

type CreateProductInput = {
  title: string;
  priceValue: number;
  category: Exclude<MarketCategory, "Tümü">;
  city: string;
  condition: ProductItem["condition"];
  description: string;
};

type CreateJobInput = {
  title: string;
  company: string;
  location: string;
  type: JobListing["type"];
  salary: string;
  description: string;
};

type AppStateContextValue = {
  // Chat
  conversations: Conversation[];
  contacts: ContactPerson[];
  sendMessage: (conversationId: string, text: string) => boolean;
  openConversation: (conversationId: string) => void;
  startConversationWithContact: (
    contact: ContactPerson,
    anonymous: boolean
  ) => string;

  // Social
  posts: SocialPost[];
  likedPostIds: string[];
  savedPostIds: string[];
  toggleLikePost: (postId: string) => void;
  toggleSavePost: (postId: string) => void;
  addComment: (postId: string, text: string) => boolean;
  publishPost: (input: {
    text: string;
    isAnonymous: boolean;
    photoLabel?: string;
  }) => SocialPost | null;

  // Market
  products: ProductItem[];
  favoriteProductIds: string[];
  cart: CartEntry[];
  cartCount: number;
  cartSubtotalFormatted: string;
  toggleFavoriteProduct: (productId: string) => void;
  addProductToCart: (productId: string) => void;
  changeCartQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  publishProduct: (input: CreateProductInput) => ProductItem;

  // Jobs
  jobs: JobListing[];
  candidates: CandidateProfile[];
  savedJobIds: string[];
  savedCandidateIds: string[];
  applications: Record<string, JobApplication>;
  toggleSaveJob: (jobId: string) => void;
  toggleSaveCandidate: (candidateId: string) => void;
  applyToJob: (jobId: string, note: string, contactInfo: string) => boolean;
  publishJobListing: (input: CreateJobInput) => JobListing;

  // Profile & Settings
  profile: UserProfile;
  privacy: PrivacySettings;
  notifications: NotificationSettings;
  security: SecuritySettings;
  updateProfile: (patch: Partial<UserProfile>) => void;
  updatePrivacy: (patch: Partial<PrivacySettings>) => void;
  updateNotifications: (patch: Partial<NotificationSettings>) => void;
  updateSecurity: (patch: Partial<SecuritySettings>) => void;
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

const PRODUCT_TINTS: Record<Exclude<MarketCategory, "Tümü">, string> = {
  "El emeği": "#345A45",
  "İkinci el": "#40536B",
  Elektronik: "#2E4A4B",
  "Ev & yaşam": "#61533E",
};

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(
    INITIAL_CONVERSATIONS
  );
  const [conversationsLoaded, setConversationsLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    const loadConversations = async () => {
      try {
        const stored = await AsyncStorage.getItem("@youmeapp/conversations-v1");
        if (stored && active) {
          const parsed: unknown = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setConversations(parsed as Conversation[]);
          }
        }
      } catch (error) {
        console.warn("Sohbet geçmişi yüklenemedi:", error);
      } finally {
        if (active) setConversationsLoaded(true);
      }
    };

    void loadConversations();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!conversationsLoaded) return;

    AsyncStorage.setItem(
      "@youmeapp/conversations-v1",
      JSON.stringify(conversations)
    ).catch((error) => {
      console.warn("Sohbet geçmişi kaydedilemedi:", error);
    });
  }, [conversations, conversationsLoaded]);
  const [posts, setPosts] = useState<SocialPost[]>(INITIAL_POSTS);
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [savedPostIds, setSavedPostIds] = useState<string[]>([]);

  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [favoriteProductIds, setFavoriteProductIds] = useState<string[]>(["p1"]);
  const [cart, setCart] = useState<CartEntry[]>([]);

  const [jobs, setJobs] = useState<JobListing[]>(INITIAL_JOBS);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [savedCandidateIds, setSavedCandidateIds] = useState<string[]>([]);
  const [applications, setApplications] = useState<
    Record<string, JobApplication>
  >({});

  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [privacy, setPrivacy] = useState<PrivacySettings>(INITIAL_PRIVACY);
  const [notifications, setNotifications] = useState<NotificationSettings>(
    INITIAL_NOTIFICATIONS
  );
  const [security, setSecurity] = useState<SecuritySettings>(INITIAL_SECURITY);

  const cartSummary = useMemo(
    () => calculateCartSummary(cart, products),
    [cart, products]
  );

  const sendMessage = (conversationId: string, text: string): boolean => {
    let didSend = false;
    setConversations((current) => {
      const result = sendMessageToConversation(current, conversationId, text);
      didSend = result.sent;
      return result.conversations;
    });
    return didSend;
  };

  const openConversation = (conversationId: string) => {
    setConversations((current) => markConversationRead(current, conversationId));
  };

  const startConversationWithContact = (
    contact: ContactPerson,
    anonymous: boolean
  ): string => {
    const result = createOrOpenConversation(conversations, contact, anonymous);
    if (result.created) {
      setConversations(result.conversations);
    }
    return result.conversationId;
  };

  const toggleLikePost = (postId: string) => {
    const result = togglePostLike(posts, likedPostIds, postId);
    setPosts(result.posts);
    setLikedPostIds(result.likedPostIds);
  };

  const toggleSavePost = (postId: string) => {
    setSavedPostIds((current) => toggleIdInList(current, postId));
  };

  const addComment = (postId: string, text: string): boolean => {
    const result = addCommentToPost(
      posts,
      postId,
      profile.fullName,
      profile.handle,
      text
    );
    if (result.added) {
      setPosts(result.posts);
    }
    return result.added;
  };

  const publishPost = (input: {
    text: string;
    isAnonymous: boolean;
    photoLabel?: string;
  }): SocialPost | null => {
    const result = createSocialPost(posts, {
      text: input.text,
      authorName: profile.fullName,
      authorHandle: profile.handle,
      authorInitials: profile.avatarInitials,
      isAnonymous: input.isAnonymous,
      photoLabel: input.photoLabel,
    });
    if (result.createdPost) {
      setPosts(result.posts);
    }
    return result.createdPost;
  };

  const toggleFavoriteProduct = (productId: string) => {
    setFavoriteProductIds((current) => toggleIdInList(current, productId));
  };

  const addProductToCart = (productId: string) => {
    setCart((current) => addToCart(current, productId));
  };

  const changeCartQuantity = (productId: string, delta: number) => {
    setCart((current) => updateCartQuantity(current, productId, delta));
  };

  const clearCart = () => setCart([]);

  const publishProduct = (input: CreateProductInput): ProductItem => {
    const item: ProductItem = {
      id: `p-${Date.now()}`,
      title: input.title.trim(),
      priceValue: input.priceValue,
      price: formatCurrencyTRY(input.priceValue),
      seller: profile.fullName,
      city: input.city.trim() || profile.city,
      condition: input.condition,
      category: input.category,
      mark: input.category.toLocaleUpperCase("tr"),
      tint: PRODUCT_TINTS[input.category],
      description: input.description.trim(),
    };
    setProducts((current) => [item, ...current]);
    return item;
  };

  const toggleSaveJob = (jobId: string) => {
    setSavedJobIds((current) => toggleIdInList(current, jobId));
  };

  const toggleSaveCandidate = (candidateId: string) => {
    setSavedCandidateIds((current) => toggleIdInList(current, candidateId));
  };

  const applyToJob = (
    jobId: string,
    note: string,
    contactInfo: string
  ): boolean => {
    const trimmedNote = note.trim();
    if (!trimmedNote) return false;
    setApplications((current) => ({
      ...current,
      [jobId]: {
        jobId,
        note: trimmedNote,
        contactInfo: contactInfo.trim() || profile.handle,
        submittedAt: "şimdi",
      },
    }));
    return true;
  };

  const publishJobListing = (input: CreateJobInput): JobListing => {
    const created: JobListing = {
      id: `job-${Date.now()}`,
      title: input.title.trim(),
      company: input.company.trim() || profile.fullName,
      location: input.location.trim() || profile.city,
      type: input.type,
      salary: input.salary.trim() || "₺ Görüşülür",
      description: input.description.trim(),
      requirements: [
        "İlan sahibi tarafından demo olarak oluşturuldu",
        "İletişim detayları sonraki sürümde doğrulanacaktır",
      ],
      postedAt: "şimdi",
      isEmployerDemo: true,
    };
    setJobs((current) => [created, ...current]);
    return created;
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfile((current) => ({ ...current, ...patch }));
  };

  const updatePrivacy = (patch: Partial<PrivacySettings>) => {
    setPrivacy((current) => ({ ...current, ...patch }));
  };

  const updateNotifications = (patch: Partial<NotificationSettings>) => {
    setNotifications((current) => ({ ...current, ...patch }));
  };

  const updateSecurity = (patch: Partial<SecuritySettings>) => {
    setSecurity((current) => ({ ...current, ...patch }));
  };

  const value: AppStateContextValue = {
    conversations,
    contacts: INITIAL_CONTACTS,
    sendMessage,
    openConversation,
    startConversationWithContact,
    posts,
    likedPostIds,
    savedPostIds,
    toggleLikePost,
    toggleSavePost,
    addComment,
    publishPost,
    products,
    favoriteProductIds,
    cart,
    cartCount: cartSummary.itemCount,
    cartSubtotalFormatted: cartSummary.formattedSubtotal,
    toggleFavoriteProduct,
    addProductToCart,
    changeCartQuantity,
    clearCart,
    publishProduct,
    jobs,
    candidates: INITIAL_CANDIDATES,
    savedJobIds,
    savedCandidateIds,
    applications,
    toggleSaveJob,
    toggleSaveCandidate,
    applyToJob,
    publishJobListing,
    profile,
    privacy,
    notifications,
    security,
    updateProfile,
    updatePrivacy,
    updateNotifications,
    updateSecurity,
  };

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }
  return context;
}
