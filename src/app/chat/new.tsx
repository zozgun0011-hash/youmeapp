import React, { useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { normalizeTurkish } from "../../state/appLogic";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";
import { ContactPerson } from "../../types/app";

export default function NewChatScreen() {
  const params = useLocalSearchParams<{ anonymous?: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();
  const { contacts, startConversationWithContact } = useAppState();
  const [query, setQuery] = useState("");
  const [anonymous, setAnonymous] = useState(params.anonymous === "1");

  const filtered = useMemo(() => {
    const q = normalizeTurkish(query);
    if (!q) return contacts;
    return contacts.filter(
      (person) =>
        normalizeTurkish(person.name).includes(q) ||
        normalizeTurkish(person.handle).includes(q) ||
        normalizeTurkish(person.role).includes(q)
    );
  }, [contacts, query]);

  const handleSelectContact = (person: ContactPerson) => {
    const conversationId = startConversationWithContact(person, anonymous);
    router.replace({ pathname: "/chat/[id]", params: { id: conversationId } });
  };

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Yeni sohbet"
          subtitle="Konuşma başlatmak için bir kişi seç."
          fallbackHref="/"
        />
      }
    >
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
          placeholder="Kişi, kullanıcı adı veya uzmanlık ara"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Kişilerde ara"
          style={[styles.searchInput, { color: colors.text }]}
        />
        {query.length > 0 ? (
          <Pressable
            onPress={() => setQuery("")}
            accessibilityRole="button"
            accessibilityLabel="Aramayı temizle"
          >
            <Ionicons name="close-circle" size={18} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>

      <SurfaceCard style={styles.toggleCard}>
        <View
          style={[styles.toggleIcon, { backgroundColor: colors.surfaceAlt }]}
        >
          <Ionicons
            name="eye-off-outline"
            size={20}
            color={anonymous ? colors.anonymous : colors.primary}
          />
        </View>
        <View style={styles.toggleCopy}>
          <Text style={[styles.toggleTitle, { color: colors.text }]}>
            Anonim kimlikle başlat
          </Text>
          <Text style={[styles.toggleSub, { color: colors.muted }]}>
            Açık olduğunda yeni sohbet gizli kimlik rozetiyle oluşturulur.
          </Text>
        </View>
        <Switch
          value={anonymous}
          onValueChange={setAnonymous}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFFFFF"
          accessibilityLabel="Anonim kimlikle başlat"
        />
      </SurfaceCard>

      <Text style={[styles.sectionLabel, { color: colors.text }]}>
        Kişiler ({filtered.length})
      </Text>

      <View style={styles.list}>
        {filtered.map((person) => (
          <Pressable
            key={person.id}
            onPress={() => handleSelectContact(person)}
            accessibilityRole="button"
            accessibilityLabel={`${person.name} ile sohbet başlat`}
            style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1 })}
          >
            <SurfaceCard style={styles.contactCard}>
              <View
                style={[
                  styles.avatar,
                  {
                    backgroundColor: anonymous
                      ? colors.anonymous
                      : person.color,
                  },
                ]}
              >
                <Text style={styles.avatarText}>
                  {anonymous ? "?" : person.initials}
                </Text>
              </View>
              <View style={styles.contactCopy}>
                <Text style={[styles.contactName, { color: colors.text }]}>
                  {person.name}
                </Text>
                <Text style={[styles.contactMeta, { color: colors.muted }]}>
                  {person.handle} · {person.role}
                </Text>
              </View>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={20}
                color={colors.primary}
              />
            </SurfaceCard>
          </Pressable>
        ))}

        {filtered.length === 0 ? (
          <EmptyState
            icon="people-outline"
            title="Eşleşen kişi bulunamadı"
            description="Farklı bir isim veya kullanıcı adı deneyebilirsin."
            actionLabel="Aramayı temizle"
            onAction={() => setQuery("")}
          />
        ) : null}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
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
  toggleCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  toggleIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleCopy: { flex: 1, gap: 3 },
  toggleTitle: { fontSize: 14, fontWeight: "700" },
  toggleSub: { fontSize: 12, lineHeight: 17 },
  sectionLabel: { fontSize: 15, fontWeight: "800" },
  list: { gap: 10 },
  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 13,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  contactCopy: { flex: 1, gap: 3 },
  contactName: { fontSize: 15, fontWeight: "700" },
  contactMeta: { fontSize: 12 },
});
