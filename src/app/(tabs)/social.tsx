import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { SectionHeading } from "../../components/SectionHeading";
import { SurfaceCard } from "../../components/SurfaceCard";
import { Tag } from "../../components/Tag";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function SocialScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const {
    posts,
    likedPostIds,
    savedPostIds,
    profile,
    toggleLikePost,
    toggleSavePost,
  } = useAppState();
  const [openMenuPostId, setOpenMenuPostId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleShare = (authorName: string) => {
    setFeedback(
      `${authorName} gönderisinin demo bağlantısı paylaşıma hazırlandı.`
    );
  };

  return (
    <AppScreen>
      <SectionHeading
        title="Sosyal"
        subtitle="Paylaş, keşfet ve topluluğa katıl."
      />

      {feedback ? (
        <FeedbackBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      ) : null}

      <SurfaceCard style={styles.composer}>
        <Pressable
          onPress={() => router.push("/social/create")}
          accessibilityRole="button"
          accessibilityLabel="Yeni gönderi oluştur"
          style={({ pressed }) => [
            styles.composerRow,
            { opacity: pressed ? 0.76 : 1 },
          ]}
        >
          <View
            style={[styles.avatar, { backgroundColor: profile.avatarColor }]}
          >
            <Text style={styles.avatarText}>{profile.avatarInitials}</Text>
          </View>
          <Text style={[styles.placeholder, { color: colors.muted }]}>
            Aklından neler geçiyor?
          </Text>
        </Pressable>
        <View
          style={[styles.composerFooter, { borderTopColor: colors.border }]}
        >
          <Pressable
            onPress={() =>
              router.push({ pathname: "/social/create", params: { photo: "1" } })
            }
            accessibilityRole="button"
            accessibilityLabel="Fotoğraflı gönderi oluştur"
            style={({ pressed }) => [
              styles.action,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Ionicons name="image-outline" size={18} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.muted }]}>
              Fotoğraf
            </Text>
          </Pressable>
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/social/create",
                params: { anonymous: "1" },
              })
            }
            accessibilityRole="button"
            accessibilityLabel="Anonim gönderi oluştur"
            style={({ pressed }) => [
              styles.action,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Ionicons name="eye-off-outline" size={18} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.muted }]}>
              Anonim
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/social/create")}
            accessibilityRole="button"
            accessibilityLabel="Paylaşım ekranını aç"
            style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}
          >
            <Tag label="Paylaşım" />
          </Pressable>
        </View>
      </SurfaceCard>

      {posts.length === 0 ? (
        <EmptyState
          icon="newspaper-outline"
          title="Henüz gönderi yok"
          description="İlk paylaşımını yaparak topluluk akışını başlatabilirsin."
          actionLabel="Gönderi oluştur"
          onAction={() => router.push("/social/create")}
        />
      ) : null}

      {posts.map((post) => {
        const isLiked = likedPostIds.includes(post.id);
        const isSaved = savedPostIds.includes(post.id);
        const menuOpen = openMenuPostId === post.id;

        return (
          <SurfaceCard key={post.id}>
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
              <Pressable
                onPress={() => setOpenMenuPostId(menuOpen ? null : post.id)}
                accessibilityRole="button"
                accessibilityLabel={`${post.name} gönderi menüsü`}
                hitSlop={8}
                style={({ pressed }) => [
                  styles.menuButton,
                  { opacity: pressed ? 0.65 : 1 },
                ]}
              >
                <Ionicons
                  name="ellipsis-horizontal"
                  size={20}
                  color={colors.muted}
                />
              </Pressable>
            </View>

            {menuOpen ? (
              <View
                style={[
                  styles.menuPanel,
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Pressable
                  onPress={() => {
                    toggleSavePost(post.id);
                    setOpenMenuPostId(null);
                    setFeedback(
                      isSaved
                        ? "Gönderi kaydedilenlerden çıkarıldı."
                        : "Gönderi yerel listene kaydedildi."
                    );
                  }}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.menuItem,
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <Ionicons
                    name={isSaved ? "bookmark" : "bookmark-outline"}
                    size={17}
                    color={colors.primary}
                  />
                  <Text style={[styles.menuItemText, { color: colors.text }]}>
                    {isSaved ? "Kaydı kaldır" : "Gönderiyi kaydet"}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    setOpenMenuPostId(null);
                    router.push({
                      pathname: "/social/[id]",
                      params: { id: post.id },
                    });
                  }}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.menuItem,
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <Ionicons
                    name="chatbubbles-outline"
                    size={17}
                    color={colors.primary}
                  />
                  <Text style={[styles.menuItemText, { color: colors.text }]}>
                    Yorumları görüntüle
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    setOpenMenuPostId(null);
                    setFeedback(
                      "Bildirim kaydı demo olarak alındı. Moderasyon servisi sonraki aşamada bağlanacaktır."
                    );
                  }}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.menuItem,
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <Ionicons
                    name="flag-outline"
                    size={17}
                    color={colors.danger}
                  />
                  <Text style={[styles.menuItemText, { color: colors.danger }]}>
                    İçeriği bildir (Demo)
                  </Text>
                </Pressable>
              </View>
            ) : null}

            <Pressable
              onPress={() =>
                router.push({ pathname: "/social/[id]", params: { id: post.id } })
              }
              accessibilityRole="button"
              accessibilityLabel={`${post.name} gönderisini aç`}
              style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
            >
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
                  <Ionicons
                    name="image-outline"
                    size={22}
                    color={colors.primary}
                  />
                  <Text style={[styles.photoText, { color: colors.text }]}>
                    {post.photoLabel} (Demo görsel etiketi)
                  </Text>
                </View>
              ) : null}
            </Pressable>

            <View
              style={[styles.postActions, { borderTopColor: colors.border }]}
            >
              <Pressable
                onPress={() => toggleLikePost(post.id)}
                accessibilityRole="button"
                accessibilityLabel={
                  isLiked ? "Beğeniyi geri al" : "Gönderiyi beğen"
                }
                style={({ pressed }) => [
                  styles.action,
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Ionicons
                  name={isLiked ? "heart" : "heart-outline"}
                  size={19}
                  color={isLiked ? colors.like : colors.muted}
                />
                <Text
                  style={[
                    styles.actionText,
                    { color: isLiked ? colors.like : colors.muted },
                  ]}
                >
                  {post.likes}
                </Text>
              </Pressable>
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/social/[id]",
                    params: { id: post.id },
                  })
                }
                accessibilityRole="button"
                accessibilityLabel={`Yorumları aç (${post.comments})`}
                style={({ pressed }) => [
                  styles.action,
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Ionicons
                  name="chatbubble-outline"
                  size={18}
                  color={colors.muted}
                />
                <Text style={[styles.actionText, { color: colors.muted }]}>
                  {post.comments}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => handleShare(post.name)}
                accessibilityRole="button"
                accessibilityLabel="Gönderiyi paylaş"
                style={({ pressed }) => [
                  styles.action,
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Ionicons
                  name="share-social-outline"
                  size={18}
                  color={colors.muted}
                />
                <Text style={[styles.actionText, { color: colors.muted }]}>
                  Paylaş
                </Text>
              </Pressable>
            </View>
          </SurfaceCard>
        );
      })}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  composer: { gap: 13 },
  composerRow: { flexDirection: "row", alignItems: "center", gap: 11 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  placeholder: { fontSize: 14 },
  composerFooter: {
    borderTopWidth: 1,
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 34,
    paddingHorizontal: 6,
  },
  actionText: { fontSize: 12, fontWeight: "700" },
  postHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  author: { flex: 1, gap: 2 },
  name: { fontSize: 14, fontWeight: "800" },
  handle: { fontSize: 12 },
  menuButton: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  menuPanel: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 8,
    gap: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  menuItemText: { fontSize: 13, fontWeight: "700" },
  postText: { fontSize: 14, lineHeight: 22 },
  photoCard: {
    marginTop: 10,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  photoText: { fontSize: 12, fontWeight: "700" },
  postActions: {
    borderTopWidth: 1,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-around",
  },
});
