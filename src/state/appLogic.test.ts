import test from "node:test";
import assert from "node:assert/strict";
import {
  INITIAL_CONTACTS,
  INITIAL_CONVERSATIONS,
  INITIAL_JOBS,
  INITIAL_POSTS,
  INITIAL_PRODUCTS,
} from "../data/demoData";
import {
  addCommentToPost,
  addToCart,
  calculateCartSummary,
  createOrOpenConversation,
  createSocialPost,
  filterConversations,
  filterJobs,
  filterProducts,
  formatCurrencyTRY,
  sendMessageToConversation,
  togglePostLike,
  updateCartQuantity,
} from "./appLogic";

test("filterConversations matches Turkish names and message text", () => {
  const byName = filterConversations(INITIAL_CONVERSATIONS, "ayşe");
  assert.equal(byName.length, 1);
  assert.equal(byName[0].id, "chat-ayse");

  const byMessage = filterConversations(INITIAL_CONVERSATIONS, "topluluk");
  assert.equal(byMessage.length, 1);
  assert.equal(byMessage[0].id, "chat-announcements");
});

test("sendMessageToConversation rejects blank input and appends valid messages to top", () => {
  const blank = sendMessageToConversation(INITIAL_CONVERSATIONS, "chat-mehmet", "   ");
  assert.equal(blank.sent, false);

  const sent = sendMessageToConversation(INITIAL_CONVERSATIONS, "chat-mehmet", "Saat 14:00 uygun.");
  assert.equal(sent.sent, true);
  assert.equal(sent.conversations[0].id, "chat-mehmet");
  assert.equal(sent.conversations[0].message, "Saat 14:00 uygun.");
  assert.equal(sent.conversations[0].messages.at(-1)?.sender, "me");
});

test("createOrOpenConversation reuses existing non-anonymous chat and creates anonymous variant", () => {
  const existing = createOrOpenConversation(INITIAL_CONVERSATIONS, INITIAL_CONTACTS[0], false);
  assert.equal(existing.created, false);
  assert.equal(existing.conversationId, "chat-ayse");

  const anon = createOrOpenConversation(INITIAL_CONVERSATIONS, INITIAL_CONTACTS[0], true);
  assert.equal(anon.created, true);
  assert.equal(anon.conversations[0].isAnonymous, true);
});

test("togglePostLike, addCommentToPost, and createSocialPost maintain accurate counts", () => {
  const liked = togglePostLike(INITIAL_POSTS, [], "post-1");
  assert.equal(liked.isLiked, true);
  assert.equal(liked.posts[0].likes, INITIAL_POSTS[0].likes + 1);

  const unliked = togglePostLike(liked.posts, liked.likedPostIds, "post-1");
  assert.equal(unliked.isLiked, false);
  assert.equal(unliked.posts[0].likes, INITIAL_POSTS[0].likes);

  const commented = addCommentToPost(
    INITIAL_POSTS,
    "post-1",
    "Test Kullanıcı",
    "@test",
    "Çok beğendim!"
  );
  assert.equal(commented.added, true);
  assert.equal(commented.posts[0].comments, INITIAL_POSTS[0].comments + 1);

  const posted = createSocialPost(INITIAL_POSTS, {
    text: "Yeni demo gönderi",
    authorName: "Test",
    authorHandle: "@test",
    authorInitials: "T",
    isAnonymous: true,
  });
  assert.ok(posted.createdPost);
  assert.equal(posted.createdPost?.name, "Gizli Kullanıcı");
  assert.equal(posted.posts.length, INITIAL_POSTS.length + 1);
});

test("filterProducts and cart calculations work accurately across categories", () => {
  const electronics = filterProducts(INITIAL_PRODUCTS, "Elektronik", "");
  assert.equal(electronics.length, 1);
  assert.equal(electronics[0].id, "p4");

  const bySeller = filterProducts(INITIAL_PRODUCTS, "Tümü", "elif");
  assert.equal(bySeller.length, 1);

  let cart = addToCart([], "p1");
  cart = addToCart(cart, "p1");
  cart = addToCart(cart, "p2");
  const summary = calculateCartSummary(cart, INITIAL_PRODUCTS);
  assert.equal(summary.itemCount, 3);
  assert.equal(summary.subtotal, 450 * 2 + 1250);
  assert.equal(summary.formattedSubtotal, "₺2.150");

  cart = updateCartQuantity(cart, "p2", -1);
  assert.equal(cart.length, 1);
  assert.equal(formatCurrencyTRY(12500), "₺12.500");
});

test("filterJobs filters by query, work type, and saved bookmarks", () => {
  const remote = filterJobs(INITIAL_JOBS, "", "Uzaktan");
  assert.equal(remote.length, 1);
  assert.equal(remote[0].id, "job-3");

  const saved = filterJobs(INITIAL_JOBS, "", "Tümü", true, ["job-1", "job-2"]);
  assert.equal(saved.length, 2);

  const byLocation = filterJobs(INITIAL_JOBS, "kadıköy", "Tümü");
  assert.equal(byLocation.length, 1);
  assert.equal(byLocation[0].id, "job-1");
});
