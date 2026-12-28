import React, { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";
import { JobListing } from "../../types/app";

const WORK_TYPES: JobListing["type"][] = [
  "Tam zamanlı",
  "Yarı zamanlı",
  "Uzaktan",
];

export default function CreateJobScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { profile, publishJobListing } = useAppState();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState(profile.city);
  const [type, setType] = useState<JobListing["type"]>("Tam zamanlı");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleCreate = () => {
    if (title.trim().length < 3) {
      setError("Lütfen en az 3 karakterlik bir pozisyon adı gir.");
      return;
    }
    if (company.trim().length < 2) {
      setError("Lütfen şirket veya işletme adını gir.");
      return;
    }
    if (description.trim().length < 10) {
      setError("Lütfen en az 10 karakterlik bir iş tanımı yaz.");
      return;
    }

    const created = publishJobListing({
      title,
      company,
      location,
      type,
      salary,
      description,
    });

    router.replace({ pathname: "/jobs/[id]", params: { id: created.id } });
  };

  return (
    <AppScreen
      keyboardAware
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="İş ilanı oluştur"
          subtitle="İşverenler için yerel demo ilan formu"
          fallbackHref="/jobs"
        />
      }
      footer={
        <ActionButton
          label="Demo ilanı yayınla"
          icon="checkmark-circle-outline"
          onPress={handleCreate}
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
        <Text style={[styles.label, { color: colors.text }]}>Pozisyon adı</Text>
        <TextInput
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            if (error) setError(null);
          }}
          placeholder="Örn: Kafe Servis Elemanı"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Pozisyon adı"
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
          İşletme / Şirket
        </Text>
        <TextInput
          value={company}
          onChangeText={(value) => {
            setCompany(value);
            if (error) setError(null);
          }}
          placeholder="Örn: Yeşil Atölye"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Şirket adı"
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.text }]}>Konum</Text>
        <TextInput
          value={location}
          onChangeText={setLocation}
          placeholder="Örn: Kadıköy, İstanbul"
          placeholderTextColor={colors.muted}
          accessibilityLabel="İlan konumu"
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
          Ücret aralığı (isteğe bağlı)
        </Text>
        <TextInput
          value={salary}
          onChangeText={setSalary}
          placeholder="Örn: ₺ 30.000 - 35.000"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Ücret aralığı"
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />
      </SurfaceCard>

      <SurfaceCard style={styles.card}>
        <Text style={[styles.label, { color: colors.text }]}>
          Çalışma şekli
        </Text>
        <View style={styles.chips}>
          {WORK_TYPES.map((option) => {
            const active = type === option;
            return (
              <Pressable
                key={option}
                onPress={() => setType(option)}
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
                  style={{
                    color: active ? colors.onPrimary : colors.text,
                    fontSize: 12,
                    fontWeight: "700",
                  }}
                >
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.text }]}>İş tanımı</Text>
        <TextInput
          value={description}
          onChangeText={(value) => {
            setDescription(value);
            if (error) setError(null);
          }}
          multiline
          placeholder="Çalışma saatleri, görev kapsamı ve beklentileri kısaca yaz."
          placeholderTextColor={colors.muted}
          accessibilityLabel="İş tanımı"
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

      <FeedbackBanner
        tone="info"
        message="Oluşturulan ilan bu sürümde yalnızca cihaz içi yerel listede görünür."
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10 },
  label: { fontSize: 13, fontWeight: "800" },
  input: {
    height: 46,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 13,
    fontSize: 14,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  textArea: {
    minHeight: 112,
    borderWidth: 1,
    borderRadius: 13,
    padding: 13,
    fontSize: 14,
    lineHeight: 20,
  },
});
