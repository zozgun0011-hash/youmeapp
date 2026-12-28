export type ChatMessage = {
  id: string;
  sender: "me" | "other" | "system";
  text: string;
  time: string;
};

export type Conversation = {
  id: string;
  name: string;
  handle: string;
  message: string;
  time: string;
  unread: number;
  initials: string;
  color: string;
  isAnonymous?: boolean;
  isSystem?: boolean;
  messages: ChatMessage[];
};

export type ContactPerson = {
  id: string;
  name: string;
  handle: string;
  role: string;
  initials: string;
  color: string;
};

export type SocialComment = {
  id: string;
  author: string;
  handle: string;
  text: string;
  time: string;
};

export type SocialPost = {
  id: string;
  name: string;
  handle: string;
  time: string;
  text: string;
  likes: number;
  comments: number;
  initials: string;
  isAnonymous?: boolean;
  photoLabel?: string;
  commentList: SocialComment[];
};

export type MarketCategory =
  | "Tümü"
  | "El emeği"
  | "İkinci el"
  | "Elektronik"
  | "Ev & yaşam";

export type ProductItem = {
  id: string;
  title: string;
  priceValue: number;
  price: string;
  seller: string;
  city: string;
  condition: "Yeni" | "El yapımı" | "Az kullanılmış";
  category: Exclude<MarketCategory, "Tümü">;
  mark: string;
  tint: string;
  description: string;
};

export type CartEntry = {
  productId: string;
  quantity: number;
};

export type JobWorkType = "Tümü" | "Tam zamanlı" | "Yarı zamanlı" | "Uzaktan";

export type JobListing = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: Exclude<JobWorkType, "Tümü">;
  salary: string;
  description: string;
  requirements: string[];
  postedAt: string;
  isEmployerDemo?: boolean;
};

export type CandidateProfile = {
  id: string;
  name: string;
  role: string;
  location: string;
  experience: string;
  availability: Exclude<JobWorkType, "Tümü">;
  skills: string[];
  initials: string;
  color: string;
};

export type JobApplication = {
  jobId: string;
  note: string;
  contactInfo: string;
  submittedAt: string;
};

export type AvatarPreset = {
  id: string;
  label: string;
  initials: string;
  color: string;
};

export type UserProfile = {
  fullName: string;
  handle: string;
  bio: string;
  city: string;
  avatarId: string;
  avatarInitials: string;
  avatarColor: string;
};

export type PrivacySettings = {
  allowAnonymousMessages: boolean;
  showOnlineStatus: boolean;
  showCityOnProfile: boolean;
  defaultAnonymousPost: boolean;
};

export type NotificationSettings = {
  chatMessages: boolean;
  socialActivity: boolean;
  marketUpdates: boolean;
  jobAlerts: boolean;
};

export type SecuritySettings = {
  twoStepDemoEnabled: boolean;
  loginAlertsDemoEnabled: boolean;
};
