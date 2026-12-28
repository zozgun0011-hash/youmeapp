import {
  AvatarPreset,
  CandidateProfile,
  ContactPerson,
  Conversation,
  JobListing,
  JobWorkType,
  MarketCategory,
  NotificationSettings,
  PrivacySettings,
  ProductItem,
  SecuritySettings,
  SocialPost,
  UserProfile,
} from "../types/app";

export const MARKET_CATEGORIES: MarketCategory[] = [
  "Tümü",
  "El emeği",
  "İkinci el",
  "Elektronik",
  "Ev & yaşam",
];

export const JOB_WORK_TYPES: JobWorkType[] = [
  "Tümü",
  "Tam zamanlı",
  "Yarı zamanlı",
  "Uzaktan",
];

export const AVATAR_PRESETS: AvatarPreset[] = [
  { id: "forest", label: "Orman Yeşili", initials: "Y", color: "#15803D" },
  { id: "pine", label: "Çam Tonu", initials: "YM", color: "#256D45" },
  { id: "slate", label: "Koyu Gri", initials: "YK", color: "#374151" },
  { id: "teal", label: "Zümrüt", initials: "Y", color: "#0F766E" },
  { id: "plum", label: "Gizli Mod", initials: "?", color: "#6B4C83" },
];

export const INITIAL_PROFILE: UserProfile = {
  fullName: "YouMeApp Kullanıcısı",
  handle: "@yeni_kullanici",
  bio: "Yerel üreticiler, güvenli iletişim ve yeni fırsatlar için buradayım.",
  city: "İstanbul",
  avatarId: "forest",
  avatarInitials: "Y",
  avatarColor: "#15803D",
};

export const INITIAL_PRIVACY: PrivacySettings = {
  allowAnonymousMessages: true,
  showOnlineStatus: true,
  showCityOnProfile: true,
  defaultAnonymousPost: false,
};

export const INITIAL_NOTIFICATIONS: NotificationSettings = {
  chatMessages: true,
  socialActivity: true,
  marketUpdates: false,
  jobAlerts: true,
};

export const INITIAL_SECURITY: SecuritySettings = {
  twoStepDemoEnabled: false,
  loginAlertsDemoEnabled: true,
};

export const INITIAL_CONTACTS: ContactPerson[] = [
  {
    id: "c-ayse",
    name: "Ayşe Yılmaz",
    handle: "@ayse_seramik",
    role: "Seramik üreticisi · Kadıköy",
    initials: "AY",
    color: "#256D45",
  },
  {
    id: "c-mehmet",
    name: "Mehmet Kaya",
    handle: "@mehmet_k",
    role: "Grafik tasarımcı · Beşiktaş",
    initials: "MK",
    color: "#536B83",
  },
  {
    id: "c-elif",
    name: "Elif Demir",
    handle: "@elif_34",
    role: "El emeği atölye · Üsküdar",
    initials: "ED",
    color: "#1E6B52",
  },
  {
    id: "c-can",
    name: "Can Arslan",
    handle: "@can_tech",
    role: "Ses ekipmanları · Şişli",
    initials: "CA",
    color: "#40536B",
  },
  {
    id: "c-zeynep",
    name: "Zeynep Aksoy",
    handle: "@zeynep_ik",
    role: "Kuzey Kahve · İşe alım",
    initials: "ZA",
    color: "#3F6212",
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "chat-ayse",
    name: "Ayşe Yılmaz",
    handle: "@ayse_seramik",
    message: "Ürün için teşekkür ederim!",
    time: "şimdi",
    unread: 2,
    initials: "AY",
    color: "#256D45",
    messages: [
      {
        id: "m1",
        sender: "other",
        text: "Merhaba, el yapımı seramik kupa hâlâ mevcut mu?",
        time: "11:20",
      },
      {
        id: "m2",
        sender: "me",
        text: "Evet, son 2 adet kaldı. İstersen detaylarını paylaşabilirim.",
        time: "11:23",
      },
      {
        id: "m3",
        sender: "other",
        text: "Ürün için teşekkür ederim!",
        time: "şimdi",
      },
    ],
  },
  {
    id: "chat-mehmet",
    name: "Mehmet Kaya",
    handle: "@mehmet_k",
    message: "Yarın görüşebilir miyiz?",
    time: "10:42",
    unread: 0,
    initials: "MK",
    color: "#536B83",
    messages: [
      {
        id: "m4",
        sender: "other",
        text: "Selam, proje taslağını inceledim, gayet sade olmuş.",
        time: "10:35",
      },
      {
        id: "m5",
        sender: "other",
        text: "Yarın görüşebilir miyiz?",
        time: "10:42",
      },
    ],
  },
  {
    id: "chat-anon",
    name: "Gizli Kullanıcı",
    handle: "Anonim sohbet",
    message: "Sana anonim bir mesaj gönderdi.",
    time: "09:18",
    unread: 1,
    initials: "?",
    color: "#6B4C83",
    isAnonymous: true,
    messages: [
      {
        id: "m6",
        sender: "system",
        text: "Bu sohbet anonim modda başlatıldı. Gerçek kimlik bilgisi paylaşılmaz.",
        time: "09:18",
      },
      {
        id: "m7",
        sender: "other",
        text: "Sana anonim bir mesaj gönderdi: Paylaşımın gerçekten ilham vericiydi!",
        time: "09:18",
      },
    ],
  },
  {
    id: "chat-announcements",
    name: "YouMeApp Duyurular",
    handle: "@youmeapp",
    message: "Topluluk kurallarımızı incele.",
    time: "Dün",
    unread: 0,
    initials: "Y",
    color: "#168A45",
    isSystem: true,
    messages: [
      {
        id: "m8",
        sender: "other",
        text: "YouMeApp 1. geliştirme aşamasına hoş geldin! Tüm sohbetler bu sürümde cihaz içi demo verisiyle çalışır.",
        time: "Dün",
      },
      {
        id: "m9",
        sender: "other",
        text: "Topluluk kurallarımızı incele ve güvenli iletişim için profilinden gizlilik ayarlarını dilediğin gibi güncelle.",
        time: "Dün",
      },
    ],
  },
];

export const INITIAL_POSTS: SocialPost[] = [
  {
    id: "post-1",
    name: "Elif",
    handle: "@elif_34",
    time: "1 sa.",
    text: "Bugün kendi yaptığım seramikleri ilk kez paylaşmanın heyecanını yaşıyorum. Küçük adımlar, güzel başlangıçlar.",
    likes: 18,
    comments: 2,
    initials: "E",
    photoLabel: "Atölye Seramik Serisi",
    commentList: [
      {
        id: "cm-1",
        author: "Mehmet Kaya",
        handle: "@mehmet_k",
        text: "Renk tonları çok doğal duruyor, emeğine sağlık!",
        time: "42 dk.",
      },
      {
        id: "cm-2",
        author: "Ayşe Yılmaz",
        handle: "@ayse_seramik",
        text: "Market bölümünde de görmek isteriz.",
        time: "18 dk.",
      },
    ],
  },
  {
    id: "post-2",
    name: "Gizli Kullanıcı",
    handle: "Anonim paylaşım",
    time: "3 sa.",
    text: "Bazen yeni bir başlangıç yapmak için sadece ilk adımı atmak gerekiyor. Bugün ertelediğin o küçük işe başla.",
    likes: 32,
    comments: 1,
    initials: "?",
    isAnonymous: true,
    commentList: [
      {
        id: "cm-3",
        author: "Can Arslan",
        handle: "@can_tech",
        text: "Bugün tam da bunu duymaya ihtiyacım vardı.",
        time: "2 sa.",
      },
    ],
  },
  {
    id: "post-3",
    name: "Doğal Tasarım",
    handle: "@dogal_tasarim",
    time: "5 sa.",
    text: "Geri dönüştürülmüş meşe ahşaptan masa lambaları hazırladık. Sade, sıcak ve uzun ömürlü parçalar üretmeye devam.",
    likes: 24,
    comments: 1,
    initials: "DT",
    commentList: [
      {
        id: "cm-4",
        author: "Elif",
        handle: "@elif_34",
        text: "Harika görünüyor, özellikle çalışma masaları için çok şık.",
        time: "4 sa.",
      },
    ],
  },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "p1",
    title: "El yapımı seramik kupa",
    priceValue: 450,
    price: "₺450",
    seller: "Elif Atölye",
    city: "Kadıköy, İstanbul",
    condition: "El yapımı",
    category: "El emeği",
    mark: "SERAMİK",
    tint: "#345A45",
    description:
      "Doğal çamurdan elde şekillendirilmiş, mat yeşil sırlı 300 ml seramik kupa. Sıcak içecekler ve günlük kullanım için uygundur.",
  },
  {
    id: "p2",
    title: "Kablosuz kulaklık",
    priceValue: 1250,
    price: "₺1.250",
    seller: "Mert",
    city: "Beşiktaş, İstanbul",
    condition: "Az kullanılmış",
    category: "İkinci el",
    mark: "İKİNCİ EL",
    tint: "#40536B",
    description:
      "Kutu ve şarj kablosu eksiksiz, yaklaşık 4 ay kullanılmış temiz Bluetooth kulaklık. Pil ömrü ilk günkü performansında.",
  },
  {
    id: "p3",
    title: "Ahşap masa lambası",
    priceValue: 890,
    price: "₺890",
    seller: "Doğal Tasarım",
    city: "Üsküdar, İstanbul",
    condition: "El yapımı",
    category: "Ev & yaşam",
    mark: "EV & YAŞAM",
    tint: "#61533E",
    description:
      "Masif kayın ağacından üretilmiş, sıcak gün ışığı LED ampullü minimalist çalışma ve başucu lambası.",
  },
  {
    id: "p4",
    title: "Mekanik kompakt klavye",
    priceValue: 1950,
    price: "₺1.950",
    seller: "Can Tech",
    city: "Şişli, İstanbul",
    condition: "Yeni",
    category: "Elektronik",
    mark: "ELEKTRONİK",
    tint: "#2E4A4B",
    description:
      "Sessiz dokunsal anahtarlı, Türkçe Q dizilimli ve USB-C bağlantılı %75 kompakt mekanik klavye.",
  },
  {
    id: "p5",
    title: "Pamuklu dokuma masa örtüsü",
    priceValue: 620,
    price: "₺620",
    seller: "Linen Ev",
    city: "Moda, İstanbul",
    condition: "Yeni",
    category: "Ev & yaşam",
    mark: "TEKSTİL",
    tint: "#4E6352",
    description:
      "%100 doğal pamuk ipliğinden dokunmuş, leke tutmaya dirençli 140x200 cm sade masa örtüsü.",
  },
];

export const INITIAL_JOBS: JobListing[] = [
  {
    id: "job-1",
    title: "Part-time Barista",
    company: "Kuzey Kahve",
    location: "Kadıköy, İstanbul",
    type: "Yarı zamanlı",
    salary: "₺ Günlük 1.150 + bahşiş",
    postedAt: "Bugün",
    description:
      "Hafta içi esnek vardiyalarda çalışabilecek, üçüncü nesil demleme ekipmanlarına ilgi duyan ekip arkadaşı arıyoruz.",
    requirements: [
      "Haftada en az 3 gün uygunluk",
      "Güler yüzlü misafir iletişimi",
      "Temel espresso bilgisi tercih sebebi",
    ],
  },
  {
    id: "job-2",
    title: "Depo Personeli",
    company: "Marmara Lojistik",
    location: "Üsküdar, İstanbul",
    type: "Tam zamanlı",
    salary: "₺ 28.000 - 32.000",
    postedAt: "1 gün önce",
    description:
      "Şehir içi e-ticaret siparişlerinin düzenli paketlenmesi, stok sayımı ve sevkiyat hazırlığı süreçlerinde görev alacak çalışma arkadaşı.",
    requirements: [
      "Düzenli ve dikkatli çalışma alışkanlığı",
      "Ekip çalışmasına yatkınlık",
      "Yemek + yol desteği mevcut",
    ],
  },
  {
    id: "job-3",
    title: "Grafik Tasarımcı",
    company: "Studio 34",
    location: "Uzaktan",
    type: "Uzaktan",
    salary: "₺ Proje bazlı / 35.000+",
    postedAt: "2 gün önce",
    description:
      "Sosyal medya görselleri, ürün katalogları ve marka kimliği çalışmaları hazırlayabilecek yaratıcı tasarımcı arıyoruz.",
    requirements: [
      "Figma ve Adobe Illustrator deneyimi",
      "Güncel portföy paylaşımı",
      "Zaman planlamasına uyum",
    ],
  },
  {
    id: "job-4",
    title: "Mobil Uygulama Destek Uzmanı",
    company: "Yeşil Bulut Yazılım",
    location: "Uzaktan",
    type: "Tam zamanlı",
    salary: "₺ 34.000 - 40.000",
    postedAt: "3 gün önce",
    description:
      "Kullanıcı geri bildirimlerini takip edecek, hata raporlarını ürün ekibine düzenli aktaracak destek uzmanı.",
    requirements: [
      "Güçlü yazılı Türkçe iletişimi",
      "Temel mobil uygulama test deneyimi",
      "Uzaktan çalışmaya uygun ekipman",
    ],
    isEmployerDemo: true,
  },
];

export const INITIAL_CANDIDATES: CandidateProfile[] = [
  {
    id: "cand-1",
    name: "Selin Ak",
    role: "Kıdemli Barista & Kafe Sorumlusu",
    location: "Kadıköy, İstanbul",
    experience: "3 yıl deneyim",
    availability: "Yarı zamanlı",
    skills: ["Espresso", "V60", "Kasa & Stok"],
    initials: "SA",
    color: "#256D45",
  },
  {
    id: "cand-2",
    name: "Burak Şahin",
    role: "Depo & Lojistik Operasyon",
    location: "Ümraniye, İstanbul",
    experience: "4 yıl deneyim",
    availability: "Tam zamanlı",
    skills: ["Stok Takibi", "El Terminali", "Sevkiyat"],
    initials: "BŞ",
    color: "#40536B",
  },
  {
    id: "cand-3",
    name: "Deniz Karaca",
    role: "UI & Marka Tasarımcısı",
    location: "İzmir / Uzaktan",
    experience: "5 yıl deneyim",
    availability: "Uzaktan",
    skills: ["Figma", "Marka Kimliği", "Sosyal Medya"],
    initials: "DK",
    color: "#3F6212",
  },
];
