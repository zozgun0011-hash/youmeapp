import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function SocialPostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();
  const { posts, likedPostIds, toggleLikePost, addComment } = useAppState();
  const [commentText, setCommentText] = useState("");
  const [errorText, setErrorText] = useState<string | null>(null);

  const postId = Array.isArray(id) ? id[0] : id;
  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return (
      <AppScreen
        edges={["top", "bottom", "left", "right"]}
        header={<ScreenHeader title="Gönderi" fallbackHref="/social" />}
      >
        <EmptyState
          icon="newspaper-outline"
          title="Gönderi bulunamadı"
          description="Bu paylaşım artık mevcut değil. Sosyal akışa dönerek diğer gönderileri inceleyebilirsin."
          actionLabel="Sosyal akışa dön"
          onAction={() => router.replace("/social")}
        />
      </AppScreen>
    );
  }

  const isLiked = likedPostIds.includes(post.id);

  const handleAddComment = () => {
    if (!commentText.trim()) {
      setErrorText("Eklemek için bir yorum yaz.");
      return;
    }
    const added = addComment(post.id, commentText);
    if (added) {
      setCommentText("");
      setErrorText(null);
    }
  };

  return (
    <AppScreen
      keyboardAware
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Gönderi detayı"
          subtitle={`${post.likes} beğeni · ${post.comments} yorum`}
          fallbackHref="/social"
        />
      }
      footer={
        <View style={styles.footerWrap}>
          {errorText ? (
            <Text style={[styles.errorText, { color: colors.danger }]}>
              {errorText}
            </Text>
          ) : null}
          <View style={styles.composerRow}>
            <View
              style={[
                styles.inputBox,
                { backgroundColor: colors.input, borderColor: colors.border },
              ]}
            >
              <TextInput
                value={commentText}
                onChangeText={(value) => {
                  setCommentText(value);
                  if (errorText) setErrorText(null);
                }}
                placeholder="Yorumunu yaz..."
                placeholderTextColor={colors.muted}
                accessibilityLabel="Yorum yaz"
                returnKeyType="send"
                onSubmitEditing={handleAddComment}
                style={[styles.input, { color: colors.text }]}
              />
            </View>
            <Pressable
              onPress={handleAddComment}
              accessibilityRole="button"
              accessibilityLabel="Yorum ekle"
              style={({ pressed }) => [
                styles.sendButton,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.78 : 1,
                },
              ]}
            >
              <Ionicons name="send" size={17} color={colors.onPrimary} />
            </Pressable>
          </View>
        </View>
      }
    >
      <SurfaceCard>
        <View style={styles.postHeader}>
          <View
            style={[
              styles.avatar,
              {
                backgroundColor: post.isAnonymous
                  ? colors.anonymous
                  : colors.primaryDark,
              },
            ]}
          >
            <Text style={styles.avatarText}>{post.initials}</Text>
          </View>
          <View style={styles.author}>
            <Text style={[styles.name, { color: colors.text }]}>
              {post.name}
            </Text>
            <Text style={[styles.handle, { color: colors.muted }]}>
              {post.handle} · {post.time}
            </Text>
          </View>
        </View>

        <Text style={[styles.postText, { color: colors.text }]}>
          {post.text}
        </Text>

        {post.photoLabel ? (
          <View
            style={[
              styles.photoCard,
              {
                backgroundColor: colors.surfaceAlt,
                borderColor: colors.border,
              },
            ]}
          >
            <Ionicons name="image-outline" size={22} color={colors.primary} />
            <Text style={[styles.photoText, { color: colors.text }]}>
              {post.photoLabel} (Demo görsel etiketi)
            </Text>
          </View>
        ) : null}

        <View style={[styles.statsRow, { borderTopColor: colors.border }]}>
          <Pressable
            onPress={() => toggleLikePost(post.id)}
            accessibilityRole="button"
            accessibilityLabel={isLiked ? "Beğeniyi geri al" : "Beğen"}
            style={({ pressed }) => [
              styles.statBtn,
              { opacity: pressed ? 0.72 : 1 },
            ]}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={20}
              color={isLiked ? colors.like : colors.muted}
            />
            <Text
              style={[
                styles.statText,
                { color: isLiked ? colors.like : colors.text },
              ]}
            >
              {post.likes} Beğeni
            </Text>
          </Pressable>
          <View style={styles.statBtn}>
            <Ionicons
              name="chatbubble-outline"
              size={18}
              color={colors.primary}
            />
            <Text style={[styles.statText, { color: colors.text }]}>
              {post.comments} Yorum
            </Text>
          </View>
        </View>
      </SurfaceCard>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Yorumlar ({post.commentList.length})
      </Text>

      {post.commentList.length === 0 ? (
        <EmptyState
          icon="chatbubble-ellipses-outline"
          title="Henüz yorum yok"
          description="Aşağıdaki alandan bu gönderiye ilk yorumu ekleyebilirsin."
        />
      ) : (
        post.commentList.map((comment) => (
          <SurfaceCard key={comment.id} style={styles.commentCard}>
            <View style={styles.commentTop}>
              <Text style={[styles.commentAuthor, { color: colors.text }]}>
                {comment.author}
              </Text>
              <Text style={[styles.commentMeta, { color: colors.muted }]}>
                {comment.handle} · {comment.time}
              </Text>
            </View>
            <Text style={[styles.commentBody, { color: colors.text }]}>
              {comment.text}
            </Text>
          </SurfaceCard>
        ))
      )}

      <FeedbackBanner
        tone="info"
        message="Yorumlar bu aşamada yerel demo verisi olarak eklenir."
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  postHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
  author: { flex: 1, gap: 2 },
  name: { fontSize: 15, fontWeight: "800" },
  handle: { fontSize: 12 },
  postText: { fontSize: 15, lineHeight: 23 },
  photoCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  photoText: { fontSize: 12, fontWeight: "700" },
  statsRow: {
    borderTopWidth: 1,
    paddingTop: 12,
    flexDirection: "row",
    gap: 20,
  },
  statBtn: { flexDirection: "row", alignItems: "center", gap: 7 },
  statText: { fontSize: 13, fontWeight: "700" },
  sectionTitle: { fontSize: 16, fontWeight: "800" },
  commentCard: { gap: 6, paddingVertical: 13 },
  commentTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 6,
  },
  commentAuthor: { fontSize: 13, fontWeight: "800" },
  commentMeta: { fontSize: 12 },
  commentBody: { fontSize: 14, lineHeight: 20 },
  footerWrap: { gap: 6 },
  errorText: { fontSize: 12, fontWeight: "600" },
  composerRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  inputBox: {
    flex: 1,
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  input: { fontSize: 14, paddingVertical: 8 },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
});
