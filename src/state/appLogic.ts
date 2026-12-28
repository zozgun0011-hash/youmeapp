import {
  CartEntry,
  ContactPerson,
  Conversation,
  JobListing,
  JobWorkType,
  MarketCategory,
  ProductItem,
  SocialPost,
} from "../types/app";

export function normalizeTurkish(value: string): string {
  return value.trim().toLocaleLowerCase("tr");
}

export function formatCurrencyTRY(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  const digits = String(rounded);
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `₺${grouped}`;
}

export function filterConversations(
  conversations: Conversation[],
  query: string
): Conversation[] {
  const q = normalizeTurkish(query);
  if (!q) return conversations;
  return conversations.filter(
    (item) =>
      normalizeTurkish(item.name).includes(q) ||
      normalizeTurkish(item.message).includes(q) ||
      normalizeTurkish(item.handle).includes(q)
  );
}

export function sendMessageToConversation(
  conversations: Conversation[],
  conversationId: string,
  rawText: string,
  timeLabel = "şimdi"
): { conversations: Conversation[]; sent: boolean } {
  const text = rawText.trim();
  if (!text) {
    return { conversations, sent: false };
  }

  const target = conversations.find((c) => c.id === conversationId);
  if (!target) {
    return { conversations, sent: false };
  }

  const nextMessage = {
    id: `msg-${Date.now()}-${target.messages.length + 1}`,
    sender: "me" as const,
    text,
    time: timeLabel,
  };

  const updated: Conversation = {
    ...target,
    message: text,
    time: timeLabel,
    unread: 0,
    messages: [...target.messages, nextMessage],
  };

  const others = conversations.filter((c) => c.id !== conversationId);
  return {
    conversations: [updated, ...others],
    sent: true,
  };
}

export function markConversationRead(
  conversations: Conversation[],
  conversationId: string
): Conversation[] {
  return conversations.map((c) =>
    c.id === conversationId ? { ...c, unread: 0 } : c
  );
}

export function createOrOpenConversation(
  conversations: Conversation[],
  contact: ContactPerson,
  anonymous: boolean
): { conversations: Conversation[]; conversationId: string; created: boolean } {
  const expectedId = anonymous ? `chat-anon-${contact.id}` : `chat-${contact.id}`;
  const existing = conversations.find(
    (c) =>
      c.id === expectedId ||
      (!anonymous && !c.isAnonymous && normalizeTurkish(c.handle) === normalizeTurkish(contact.handle))
  );

  if (existing) {
    return {
      conversations,
      conversationId: existing.id,
      created: false,
    };
  }

  const newConversation: Conversation = {
    id: expectedId,
    name: anonymous ? `Gizli · ${contact.name}` : contact.name,
    handle: anonymous ? "Anonim sohbet" : contact.handle,
    message: anonymous
      ? "Anonim sohbet başlatıldı."
      : "Yeni sohbet başlatıldı.",
    time: "şimdi",
    unread: 0,
    initials: anonymous ? "?" : contact.initials,
    color: anonymous ? "#6B4C83" : contact.color,
    isAnonymous: anonymous,
    messages: [
      {
        id: `sys-${Date.now()}`,
        sender: "system",
        text: anonymous
          ? "Anonim demo sohbeti başlatıldı. Mesajlar yalnızca bu cihazda yerel olarak saklanır."
          : `${contact.name} ile demo sohbeti başlatıldı.`,
        time: "şimdi",
      },
    ],
  };

  return {
    conversations: [newConversation, ...conversations],
    conversationId: newConversation.id,
    created: true,
  };
}

export function toggleIdInList(list: string[], id: string): string[] {
  return list.includes(id)
    ? list.filter((item) => item !== id)
    : [...list, id];
}

export function togglePostLike(
  posts: SocialPost[],
  likedPostIds: string[],
  postId: string
): { posts: SocialPost[]; likedPostIds: string[]; isLiked: boolean } {
  const currentlyLiked = likedPostIds.includes(postId);
  const nextLiked = currentlyLiked
    ? likedPostIds.filter((id) => id !== postId)
    : [...likedPostIds, postId];

  const nextPosts = posts.map((post) => {
    if (post.id !== postId) return post;
    const nextCount = Math.max(0, post.likes + (currentlyLiked ? -1 : 1));
    return { ...post, likes: nextCount };
  });

  return {
    posts: nextPosts,
    likedPostIds: nextLiked,
    isLiked: !currentlyLiked,
  };
}

export function addCommentToPost(
  posts: SocialPost[],
  postId: string,
  author: string,
  handle: string,
  rawText: string
): { posts: SocialPost[]; added: boolean } {
  const text = rawText.trim();
  if (!text) return { posts, added: false };

  let found = false;
  const nextPosts = posts.map((post) => {
    if (post.id !== postId) return post;
    found = true;
    const comment = {
      id: `cm-${Date.now()}-${post.commentList.length + 1}`,
      author,
      handle,
      text,
      time: "şimdi",
    };
    return {
      ...post,
      comments: post.comments + 1,
      commentList: [...post.commentList, comment],
    };
  });

  return { posts: nextPosts, added: found };
}

export function createSocialPost(
  posts: SocialPost[],
  input: {
    text: string;
    authorName: string;
    authorHandle: string;
    authorInitials: string;
    isAnonymous: boolean;
    photoLabel?: string;
  }
): { posts: SocialPost[]; createdPost: SocialPost | null } {
  const trimmed = input.text.trim();
  if (!trimmed) {
    return { posts, createdPost: null };
  }

  const createdPost: SocialPost = {
    id: `post-${Date.now()}`,
    name: input.isAnonymous ? "Gizli Kullanıcı" : input.authorName,
    handle: input.isAnonymous ? "Anonim paylaşım" : input.authorHandle,
    time: "şimdi",
    text: trimmed,
    likes: 0,
    comments: 0,
    initials: input.isAnonymous ? "?" : input.authorInitials,
    isAnonymous: input.isAnonymous,
    photoLabel: input.photoLabel?.trim() || undefined,
    commentList: [],
  };

  return {
    posts: [createdPost, ...posts],
    createdPost,
  };
}

export function filterProducts(
  products: ProductItem[],
  category: MarketCategory,
  query: string,
  favoriteOnly = false,
  favoriteIds: string[] = []
): ProductItem[] {
  const q = normalizeTurkish(query);
  return products.filter((item) => {
    const matchesCategory = category === "Tümü" || item.category === category;
    const matchesFav = !favoriteOnly || favoriteIds.includes(item.id);
    const matchesQuery =
      !q ||
      normalizeTurkish(item.title).includes(q) ||
      normalizeTurkish(item.category).includes(q) ||
      normalizeTurkish(item.seller).includes(q) ||
      normalizeTurkish(item.city).includes(q);
    return matchesCategory && matchesFav && matchesQuery;
  });
}

export function addToCart(cart: CartEntry[], productId: string): CartEntry[] {
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    return cart.map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  }
  return [...cart, { productId, quantity: 1 }];
}

export function updateCartQuantity(
  cart: CartEntry[],
  productId: string,
  delta: number
): CartEntry[] {
  return cart
    .map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function calculateCartSummary(
  cart: CartEntry[],
  products: ProductItem[]
): { itemCount: number; subtotal: number; formattedSubtotal: string } {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotal = 0;

  for (const entry of cart) {
    const product = productMap.get(entry.productId);
    if (!product) continue;
    itemCount += entry.quantity;
    subtotal += product.priceValue * entry.quantity;
  }

  return {
    itemCount,
    subtotal,
    formattedSubtotal: formatCurrencyTRY(subtotal),
  };
}

export function filterJobs(
  jobs: JobListing[],
  query: string,
  workType: JobWorkType,
  savedOnly = false,
  savedIds: string[] = []
): JobListing[] {
  const q = normalizeTurkish(query);
  return jobs.filter((job) => {
    const matchesType = workType === "Tümü" || job.type === workType;
    const matchesSaved = !savedOnly || savedIds.includes(job.id);
    const matchesQuery =
      !q ||
      normalizeTurkish(job.title).includes(q) ||
      normalizeTurkish(job.company).includes(q) ||
      normalizeTurkish(job.location).includes(q) ||
      normalizeTurkish(job.type).includes(q);
    return matchesType && matchesSaved && matchesQuery;
  });
}
