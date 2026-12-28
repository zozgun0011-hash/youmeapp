import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { SectionHeading } from "../../components/SectionHeading";
import { SurfaceCard } from "../../components/SurfaceCard";
import { useAppState } from "../../state/AppStateProvider";
import { ThemeMode } from "../../theme/palette";
import { useAppTheme } from "../../theme/ThemeProvider";

const MODES: {
  value: ThemeMode;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { value: "system", label: "Sistem", icon: "phone-portrait-outline" },
  { value: "light", label: "Açık", icon: "sunny-outline" },
  { value: "dark", label: "Koyu", icon: "moon-outline" },
];

const MENU_ITEMS: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  href: Href;
}[] = [
  {
    icon: "person-outline",
    title: "Kişisel bilgiler ve fotoğraf",
    subtitle: "Ad, kullanıcı adı, biyografi ve profil fotoğrafını düzenle",
    href: "/profile/edit",
  },
  {
    icon: "settings-outline",
    title: "Hesap ayarları",
    subtitle: "Hesap özeti ve doğrulama durumu",
    href: "/profile/account",
  },
  {
    icon: "eye-off-outline",
    title: "Gizlilik ve anonimlik",
    subtitle: "Görünürlük ve anonim sohbet tercihlerini yönet",
    href: "/profile/privacy",
  },
  {
    icon: "notifications-outline",
    title: "Bildirim ayarları",
    subtitle: "Sohbet, sosyal, market ve iş bildirim tercihleri",
    href: "/profile/notifications",
  },
  {
    icon: "color-palette-outline",
    title: "Tema ve görünüm",
    subtitle: "Sistem, açık ve koyu tema önizlemesi",
    href: "/profile/theme",
  },
  {
    icon: "lock-closed-outline",
    title: "Güvenlik ve destek",
    subtitle: "Oturum güvenliği taslağı ve yardım merkezi",
    href: "/profile/security",
  },
];

export default function ProfileScreen() {
  const { colors, mode, setMode } = useAppTheme();
  const router = useRouter();
  const { profile, privacy, favoriteProductIds, savedJobIds, cartCount } =
    useAppState();

  return (
    <AppScreen>
      <SectionHeading
        title="Profil"
        subtitle="Hesabını, görünümünü ve gizlilik tercihlerini yönet."
      />

      <SurfaceCard style={styles.profileCard}>
        <Pressable
          onPress={() => router.push("/profile/edit")}
          accessibilityRole="button"
          accessibilityLabel="Profil fotoğrafını değiştir"
          style={({ pressed }) => [
            styles.avatarWrap,
            { opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <View
            style={[styles.avatar, { backgroundColor: profile.avatarColor }]}
          >
            <Text style={styles.avatarText}>{profile.avatarInitials}</Text>
          </View>
          <View
            style={[
              styles.cameraBadge,
              {
                backgroundColor: colors.primary,
                borderColor: colors.surface,
              },
            ]}
          >
            <Ionicons name="camera" size={14} color={colors.onPrimary} />
          </View>
        </Pressable>

        <Text style={[styles.name, { color: colors.text }]}>
          {profile.fullName}
        </Text>
        <Text style={[styles.handle, { color: colors.muted }]}>
          {profile.handle}
          {privacy.showCityOnProfile && profile.city
            ? ` · ${profile.city}`
            : ""}
        </Text>
        {profile.bio ? (
          <Text style={[styles.bio, { color: colors.muted }]}>
            {profile.bio}
          </Text>
        ) : null}

        <View style={[styles.verified, { backgroundColor: colors.surfaceAlt }]}>
          <Ionicons name="shield-checkmark" color={colors.primary} size={15} />
          <Text
            style={{ color: colors.primary, fontSize: 12, fontWeight: "700" }}
          >
            Telefon doğrulaması sonraki aşamada
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View
            style={[
              styles.statPill,
              { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statNum, { color: colors.text }]}>
              {favoriteProductIds.length}
            </Text>
            <Text style={[styles.statLbl, { color: colors.muted }]}>
              Favori
            </Text>
          </View>
          <View
            style={[
              styles.statPill,
              { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statNum, { color: colors.text }]}>
              {savedJobIds.length}
            </Text>
            <Text style={[styles.statLbl, { color: colors.muted }]}>
              Kayıtlı iş
            </Text>
          </View>
          <View
            style={[
              styles.statPill,
              { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statNum, { color: colors.text }]}>
              {cartCount}
            </Text>
            <Text style={[styles.statLbl, { color: colors.muted }]}>Sepet</Text>
          </View>
        </View>

        <ActionButton
          label="Profili düzenle"
          icon="create-outline"
          variant="secondary"
          compact
          onPress={() => router.push("/profile/edit")}
          style={styles.editBtn}
        />
      </SurfaceCard>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>Görünüm</Text>
      <SurfaceCard>
        <Text style={[styles.description, { color: colors.muted }]}>
          Uygulamanın temasını seç. Sistem seçeneği cihazının görünümünü takip
          eder.
        </Text>
        <View style={styles.modeRow}>
          {MODES.map((item) => {
            const active = mode === item.value;
            return (
              <Pressable
                key={item.value}
                onPress={() => setMode(item.value)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.modeButton,
                  {
                    backgroundColor: active
                      ? colors.surfaceAlt
                      : colors.background,
                    borderColor: active ? colors.primary : colors.border,
                    opacity: pressed ? 0.78 : 1,
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={18}
                  color={active ? colors.primary : colors.muted}
                />
                <Text
                  style={{
                    color: active ? colors.primary : colors.muted,
                    fontSize: 12,
                    fontWeight: "800",
                  }}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SurfaceCard>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Hesap ve ayarlar
      </Text>
      <SurfaceCard style={styles.menuCard}>
        {MENU_ITEMS.map((item, idx) => (
          <Pressable
            key={item.title}
            onPress={() => router.push(item.href)}
            accessibilityRole="button"
            accessibilityLabel={item.title}
            style={({ pressed }) => [
              styles.menuRow,
              idx < MENU_ITEMS.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: colors.border,
              },
              { opacity: pressed ? 0.72 : 1 },
            ]}
          >
            <View
              style={[styles.menuIcon, { backgroundColor: colors.surfaceAlt }]}
            >
              <Ionicons name={item.icon} size={19} color={colors.primary} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[styles.menuTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.menuSub, { color: colors.muted }]}>
                {item.subtitle}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </Pressable>
        ))}
      </SurfaceCard>

      <Text style={[styles.version, { color: colors.muted }]}>
        YouMeApp · Aşama 1 · 1.0.0
      </Text>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  profileCard: { alignItems: "center", paddingVertical: 22 },
  avatarWrap: { position: "relative" },
  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#FFFFFF", fontSize: 26, fontWeight: "900" },
  cameraBadge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  name: { fontSize: 18, fontWeight: "900", marginTop: 8 },
  handle: { fontSize: 13 },
  bio: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
    maxWidth: 340,
    marginTop: 2,
  },
  verified: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 6,
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
    width: "100%",
  },
  statPill: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    gap: 2,
  },
  statNum: { fontSize: 16, fontWeight: "900" },
  statLbl: { fontSize: 12, fontWeight: "600" },
  editBtn: { marginTop: 6, width: "100%" },
  sectionTitle: { fontSize: 16, fontWeight: "800" },
  description: { fontSize: 12, lineHeight: 18 },
  modeRow: { flexDirection: "row", gap: 8 },
  modeButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    gap: 6,
  },
  menuCard: { paddingVertical: 4, gap: 0 },
  menuRow: {
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  menuTitle: { fontSize: 14, fontWeight: "700" },
  menuSub: { fontSize: 12, lineHeight: 17 },
  version: { textAlign: "center", fontSize: 12, marginTop: 4 },
});
