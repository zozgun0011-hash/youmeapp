import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { AVATAR_PRESETS } from "../../data/demoData";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function EditProfileScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { profile, updateProfile } = useAppState();

  const [fullName, setFullName] = useState(profile.fullName);
  const [handle, setHandle] = useState(profile.handle);
  const [city, setCity] = useState(profile.city);
  const [bio, setBio] = useState(profile.bio);
  const [avatarId, setAvatarId] = useState(profile.avatarId);
  const [avatarColor, setAvatarColor] = useState(profile.avatarColor);
  const [avatarInitials, setAvatarInitials] = useState(profile.avatarInitials);
  const [photoNotice, setPhotoNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    const cleanName = fullName.trim();
    const cleanHandle = handle.trim();

    if (cleanName.length < 2) {
      setError("Ad soyad en az 2 karakter olmalıdır.");
      return;
    }
    if (cleanHandle.length < 3) {
      setError("Kullanıcı adı en az 3 karakter olmalıdır.");
      return;
    }

    const normalizedHandle = cleanHandle.startsWith("@")
      ? cleanHandle
      : `@${cleanHandle}`;

    updateProfile({
      fullName: cleanName,
      handle: normalizedHandle,
      city: city.trim(),
      bio: bio.trim(),
      avatarId,
      avatarColor,
      avatarInitials: avatarInitials.trim().slice(0, 2).toUpperCase() || "Y",
    });

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/profile");
    }
  };

  return (
    <AppScreen
      keyboardAware
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Profili düzenle"
          subtitle="Bilgilerini ve profil fotoğrafı görünümünü güncelle"
          fallbackHref="/profile"
        />
      }
      footer={
        <ActionButton
          label="Değişiklikleri kaydet"
          icon="checkmark-circle-outline"
          onPress={handleSave}
        />
      }
    >
      {error ? (
        <FeedbackBanner
          tone="error"
          message={error}
          onDismiss={() => setError(null)}
        />
      ) : null}

      {photoNotice ? (
        <FeedbackBanner
          tone="info"
          message={photoNotice}
          onDismiss={() => setPhotoNotice(null)}
        />
      ) : null}

      <SurfaceCard style={styles.photoCard}>
        <View style={[styles.previewAvatar, { backgroundColor: avatarColor }]}>
          <Text style={styles.previewText}>
            {avatarInitials.trim().slice(0, 2).toUpperCase() || "Y"}
          </Text>
        </View>
        <Text style={[styles.photoTitle, { color: colors.text }]}>
          Profil fotoğrafı (Demo arayüzü)
        </Text>
        <Text style={[styles.photoSub, { color: colors.muted }]}>
          Hazır renk temalarından birini seçebilir veya baş harflerini
          özelleştirebilirsin.
        </Text>

        <View style={styles.presetsRow}>
          {AVATAR_PRESETS.map((preset) => {
            const active = avatarId === preset.id;
            return (
              <Pressable
                key={preset.id}
                onPress={() => {
                  setAvatarId(preset.id);
                  setAvatarColor(preset.color);
                  setAvatarInitials(preset.initials);
                }}
                accessibilityRole="button"
                accessibilityLabel={`${preset.label} avatarını seç`}
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.presetBtn,
                  {
                    borderColor: active ? colors.primary : colors.border,
                    backgroundColor: active
                      ? colors.surfaceAlt
                      : colors.background,
                    opacity: pressed ? 0.78 : 1,
                  },
                ]}
              >
                <View
                  style={[styles.presetDot, { backgroundColor: preset.color }]}
                >
                  <Text style={styles.presetDotText}>{preset.initials}</Text>
                </View>
                <Text style={[styles.presetLabel, { color: colors.text }]}>
                  {preset.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <ActionButton
          label="Cihaz galerisinden fotoğraf seç (Sonraki aşama)"
          icon="image-outline"
          variant="secondary"
          compact
          onPress={() =>
            setPhotoNotice(
              "Gerçek galeri yükleme ve bulut depolama entegrasyonu sonraki backend aşamasında eklenecektir. Şimdilik üstteki hazır avatar stillerini kaydedebilirsin."
            )
          }
          style={{ width: "100%" }}
        />
      </SurfaceCard>

      <SurfaceCard style={styles.formCard}>
        <Text style={[styles.label, { color: colors.text }]}>Ad soyad</Text>
        <TextInput
          value={fullName}
          onChangeText={(value) => {
            setFullName(value);
            if (error) setError(null);
          }}
          placeholder="Adın ve soyadın"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Ad soyad"
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.text }]}>Kullanıcı adı</Text>
        <TextInput
          value={handle}
          onChangeText={(value) => {
            setHandle(value);
            if (error) setError(null);
          }}
          autoCapitalize="none"
          placeholder="@kullanici_adi"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Kullanıcı adı"
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.text }]}>
          Avatar harfleri (1-2 karakter)
        </Text>
        <TextInput
          value={avatarInitials}
          onChangeText={(value) => setAvatarInitials(value.slice(0, 2))}
          maxLength={2}
          autoCapitalize="characters"
          placeholder="Örn: YM"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Avatar harfleri"
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.text }]}>Şehir</Text>
        <TextInput
          value={city}
          onChangeText={setCity}
          placeholder="Örn: İstanbul"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Şehir"
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.text }]}>Kısa biyografi</Text>
        <TextInput
          value={bio}
          onChangeText={setBio}
          multiline
          maxLength={160}
          placeholder="Kendinden kısaca bahset..."
          placeholderTextColor={colors.muted}
          accessibilityLabel="Kısa biyografi"
          textAlignVertical="top"
          style={[
            styles.textArea,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />
      </SurfaceCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  photoCard: { alignItems: "center", gap: 10 },
  previewAvatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    alignItems: "center",
    justifyContent: "center",
  },
  previewText: { color: "#FFFFFF", fontSize: 28, fontWeight: "900" },
  photoTitle: { fontSize: 15, fontWeight: "800" },
  photoSub: { fontSize: 12, lineHeight: 18, textAlign: "center" },
  presetsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    width: "100%",
  },
  presetBtn: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  presetDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  presetDotText: { color: "#FFFFFF", fontSize: 11, fontWeight: "800" },
  presetLabel: { fontSize: 12, fontWeight: "700" },
  formCard: { gap: 10 },
  label: { fontSize: 13, fontWeight: "800" },
  input: {
    height: 46,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 13,
    fontSize: 14,
  },
  textArea: {
    minHeight: 96,
    borderWidth: 1,
    borderRadius: 13,
    padding: 13,
    fontSize: 14,
    lineHeight: 20,
  },
});
