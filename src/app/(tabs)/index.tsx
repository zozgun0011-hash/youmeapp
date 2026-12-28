import React, { useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { SectionHeading } from "../../components/SectionHeading";
import { SurfaceCard } from "../../components/SurfaceCard";
import { filterConversations } from "../../state/appLogic";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function ChatsScreen() {
  const { colors } = useAppTheme();
  const { conversations, openConversation } = useAppState();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => filterConversations(conversations, query),
    [conversations, query]
  );

  const handleOpenChat = (conversationId: string) => {
    openConversation(conversationId);
    router.push({ pathname: "/chat/[id]", params: { id: conversationId } });
  };

  return (
    <AppScreen>
      <View style={styles.top}>
        <View>
          <Text style={[styles.brand, { color: colors.primary }]}>YouMeApp</Text>
          <Text style={[styles.kicker, { color: colors.muted }]}>
            Mesajların burada güvende
          </Text>
        </View>
        <Pressable
          onPress={() => router.push("/chat/new")}
          accessibilityRole="button"
          accessibilityLabel="Yeni sohbet başlat"
          style={({ pressed }) => [
            styles.iconButton,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.72 : 1,
            },
          ]}
        >
          <Ionicons name="create-outline" size={21} color={colors.text} />
        </Pressable>
      </View>

      <SectionHeading title="Sohbetler" subtitle="İnsanlarla bağlantıda kal." />

      <View
        style={[
          styles.search,
          { backgroundColor: colors.input, borderColor: colors.border },
        ]}
      >
        <Ionicons name="search-outline" size={19} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Sohbetlerde veya mesajlarda ara"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Sohbetlerde ara"
          style={[styles.searchInput, { color: colors.text }]}
        />
        {query.length > 0 ? (
          <Pressable
            onPress={() => setQuery("")}
            accessibilityRole="button"
            accessibilityLabel="Aramayı temizle"
            hitSlop={8}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          >
            <Ionicons name="close-circle" size={18} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>

      <Pressable
        onPress={() =>
          router.push({ pathname: "/chat/new", params: { anonymous: "1" } })
        }
        accessibilityRole="button"
        accessibilityLabel="Anonim sohbet başlat"
        style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
      >
        <SurfaceCard style={styles.privacyCard}>
          <View
            style={[styles.privacyIcon, { backgroundColor: colors.surfaceAlt }]}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={22}
              color={colors.primary}
            />
          </View>
          <View style={styles.privacyCopy}>
            <Text style={[styles.privacyTitle, { color: colors.text }]}>
              Anonim sohbet hazır
            </Text>
            <Text style={[styles.privacyText, { color: colors.muted }]}>
              Gizli kimliğinle de yeni bir demo sohbet başlatabilirsin.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.muted} />
        </SurfaceCard>
      </Pressable>

      <View style={styles.list}>
        {filtered.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => handleOpenChat(item.id)}
            accessibilityRole="button"
            accessibilityLabel={`${item.name} sohbetini aç`}
            style={({ pressed }) => [
              styles.chatRow,
              { opacity: pressed ? 0.72 : 1 },
            ]}
          >
            <View style={[styles.avatar, { backgroundColor: item.color }]}>
              <Text style={styles.avatarText}>{item.initials}</Text>
            </View>
            <View
              style={[styles.chatContent, { borderBottomColor: colors.border }]}
            >
              <View style={styles.chatTop}>
                <View style={styles.nameRow}>
                  <Text
                    numberOfLines={1}
                    style={[styles.chatName, { color: colors.text }]}
                  >
                    {item.name}
                  </Text>
                  {item.isAnonymous ? (
                    <View
                      style={[
                        styles.anonPill,
                        { backgroundColor: colors.surfaceAlt },
                      ]}
                    >
                      <Text
                        style={[styles.anonPillText, { color: colors.primary }]}
                      >
                        Anonim
                      </Text>
                    </View>
                  ) : null}
                </View>
                <Text style={[styles.time, { color: colors.muted }]}>
                  {item.time}
                </Text>
              </View>
              <View style={styles.chatBottom}>
                <Text
                  numberOfLines={1}
                  style={[styles.message, { color: colors.muted }]}
                >
                  {item.message}
                </Text>
                {item.unread > 0 ? (
                  <View
                    style={[styles.unread, { backgroundColor: colors.primary }]}
                  >
                    <Text
                      style={[styles.unreadText, { color: colors.onPrimary }]}
                    >
                      {item.unread}
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          </Pressable>
        ))}

        {filtered.length === 0 ? (
          <EmptyState
            icon="chatbubble-ellipses-outline"
            title="Sohbet bulunamadı"
            description="Arama ifadesine uyan bir konuşma yok. Aramayı temizleyebilir veya yeni bir sohbet başlatabilirsin."
            actionLabel={query ? "Aramayı temizle" : "Yeni sohbet başlat"}
            onAction={() => {
              if (query) {
                setQuery("");
              } else {
                router.push("/chat/new");
              }
            }}
          />
        ) : null}
      </View>

      <Text style={[styles.demoNote, { color: colors.muted }]}>
        Sohbetler bu aşamada yalnızca cihaz içi yerel demo verisiyle çalışır.
      </Text>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: { fontSize: 23, fontWeight: "900", letterSpacing: -0.6 },
  kicker: { fontSize: 12, marginTop: 3 },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  search: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 9,
  },
  searchInput: { flex: 1, fontSize: 14 },
  privacyCard: { flexDirection: "row", alignItems: "center", padding: 12 },
  privacyIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  privacyCopy: { flex: 1, gap: 3 },
  privacyTitle: { fontSize: 14, fontWeight: "700" },
  privacyText: { fontSize: 12, lineHeight: 17 },
  list: { gap: 2 },
  chatRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 76,
  },
  avatar: {
    width: 49,
    height: 49,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
  chatContent: {
    flex: 1,
    alignSelf: "stretch",
    justifyContent: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 6,
  },
  chatTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  nameRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  chatName: { fontSize: 15, fontWeight: "700", flexShrink: 1 },
  anonPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 99,
  },
  anonPillText: { fontSize: 11, fontWeight: "700" },
  time: { fontSize: 12 },
  chatBottom: { flexDirection: "row", alignItems: "center", gap: 8 },
  message: { flex: 1, fontSize: 13 },
  unread: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  unreadText: { fontSize: 12, fontWeight: "900" },
  demoNote: { fontSize: 12, lineHeight: 18, textAlign: "center" },
});
