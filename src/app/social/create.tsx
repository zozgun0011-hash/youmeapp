import React, { useState } from "react";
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
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

const PHOTO_PRESETS = ["Yok", "Atölye", "Günlük", "Ürün", "Doğa"];

export default function CreatePostScreen() {
  const params = useLocalSearchParams<{ anonymous?: string; photo?: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();
  const { profile, privacy, publishPost } = useAppState();

  const [text, setText] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(
    params.anonymous === "1" || privacy.defaultAnonymousPost
  );
  const [photoLabel, setPhotoLabel] = useState(
    params.photo === "1" ? "Atölye" : "Yok"
  );
  const [error, setError] = useState<string | null>(null);

  const handlePublish = () => {
    if (text.trim().length < 3) {
      setError("Paylaşmak için en az 3 karakterlik bir metin yaz.");
      return;
    }

    const created = publishPost({
      text,
      isAnonymous,
      photoLabel: photoLabel === "Yok" ? undefined : photoLabel,
    });

    if (created) {
      router.replace("/social");
    }
  };

  return (
    <AppScreen
      keyboardAware
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Gönderi oluştur"
          subtitle={
            isAnonymous
              ? "Anonim paylaşım olarak yayınlanacak"
              : `${profile.fullName} (${profile.handle})`
          }
          fallbackHref="/social"
        />
      }
      footer={
        <ActionButton
          label="Gönderiyi paylaş (Demo)"
          icon="send-outline"
          onPress={handlePublish}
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

      <SurfaceCard style={styles.card}>
        <Text style={[styles.label, { color: colors.text }]}>
          Paylaşım metni
        </Text>
        <TextInput
          value={text}
          onChangeText={(value) => {
            setText(value);
            if (error) setError(null);
          }}
          multiline
          maxLength={320}
          placeholder="Toplulukla ne paylaşmak istersin?"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Paylaşım metni"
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
        <Text style={[styles.counter, { color: colors.muted }]}>
          {text.length} / 320
        </Text>
      </SurfaceCard>

      <SurfaceCard style={styles.toggleRow}>
        <View
          style={[styles.iconBox, { backgroundColor: colors.surfaceAlt }]}
        >
          <Ionicons
            name="eye-off-outline"
            size={20}
            color={isAnonymous ? colors.anonymous : colors.primary}
          />
        </View>
        <View style={styles.toggleCopy}>
          <Text style={[styles.toggleTitle, { color: colors.text }]}>
            Anonim paylaş
          </Text>
          <Text style={[styles.toggleSub, { color: colors.muted }]}>
            Adın yerine "Gizli Kullanıcı" etiketi görünür.
          </Text>
        </View>
        <Switch
          value={isAnonymous}
          onValueChange={setIsAnonymous}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFFFFF"
          accessibilityLabel="Anonim paylaş"
        />
      </SurfaceCard>

      <SurfaceCard style={styles.card}>
        <Text style={[styles.label, { color: colors.text }]}>
          Demo görsel etiketi (isteğe bağlı)
        </Text>
        <View style={styles.chips}>
          {PHOTO_PRESETS.map((option) => {
            const active = photoLabel === option;
            return (
              <Pressable
                key={option}
                onPress={() => setPhotoLabel(option)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    backgroundColor: active ? colors.primary : colors.surfaceAlt,
                    borderColor: active ? colors.primary : colors.border,
                    opacity: pressed ? 0.78 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? colors.onPrimary : colors.text },
                  ]}
                >
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SurfaceCard>

      <FeedbackBanner
        tone="info"
        message="Bu aşamada paylaşımlar yalnızca yerel demo akışına eklenir; gerçek sunucu kaydı sonraki aşamada eklenecektir."
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10 },
  label: { fontSize: 14, fontWeight: "800" },
  textArea: {
    minHeight: 136,
    borderWidth: 1,
    borderRadius: 14,
    padding: 13,
    fontSize: 14,
    lineHeight: 21,
  },
  counter: { fontSize: 12, textAlign: "right" },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleCopy: { flex: 1, gap: 3 },
  toggleTitle: { fontSize: 14, fontWeight: "700" },
  toggleSub: { fontSize: 12, lineHeight: 17 },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  chipText: { fontSize: 12, fontWeight: "700" },
});
