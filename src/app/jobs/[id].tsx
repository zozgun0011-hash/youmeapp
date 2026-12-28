import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { Tag } from "../../components/Tag";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();
  const {
    jobs,
    savedJobIds,
    applications,
    profile,
    toggleSaveJob,
    applyToJob,
  } = useAppState();

  const jobId = Array.isArray(id) ? id[0] : id;
  const job = jobs.find((item) => item.id === jobId);

  const [showForm, setShowForm] = useState(false);
  const [note, setNote] = useState("");
  const [contactInfo, setContactInfo] = useState(profile.handle);
  const [error, setError] = useState<string | null>(null);

  if (!job) {
    return (
      <AppScreen
        edges={["top", "bottom", "left", "right"]}
        header={<ScreenHeader title="İş ilanı" fallbackHref="/jobs" />}
      >
        <EmptyState
          icon="briefcase-outline"
          title="İlan bulunamadı"
          description="Bu iş ilanı artık yayında değil. İş fırsatları sekmesine dönerek diğer ilanlara göz atabilirsin."
          actionLabel="İlanlara dön"
          onAction={() => router.replace("/jobs")}
        />
      </AppScreen>
    );
  }

  const isSaved = savedJobIds.includes(job.id);
  const existingApplication = applications[job.id];

  const handleApply = () => {
    if (note.trim().length < 8) {
      setError("Lütfen kendinden kısaca bahseden en az 8 karakterlik bir not yaz.");
      return;
    }
    const ok = applyToJob(job.id, note, contactInfo);
    if (ok) {
      setShowForm(false);
      setNote("");
      setError(null);
    }
  };

  return (
    <AppScreen
      keyboardAware
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="İlan detayı"
          subtitle={job.company}
          fallbackHref="/jobs"
          rightAction={
            <Pressable
              onPress={() => toggleSaveJob(job.id)}
              accessibilityRole="button"
              accessibilityLabel={isSaved ? "Kaydı kaldır" : "İlanı kaydet"}
              style={({ pressed }) => [
                styles.iconBtn,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.72 : 1,
                },
              ]}
            >
              <Ionicons
                name={isSaved ? "bookmark" : "bookmark-outline"}
                size={20}
                color={isSaved ? colors.primary : colors.text}
              />
            </Pressable>
          }
        />
      }
      footer={
        existingApplication ? (
          <ActionButton
            label="Demo başvuru kaydedildi"
            icon="checkmark-circle-outline"
            variant="secondary"
            disabled
            onPress={() => {}}
          />
        ) : showForm ? (
          <View style={styles.footerRow}>
            <ActionButton
              label="Vazgeç"
              variant="secondary"
              onPress={() => {
                setShowForm(false);
                setError(null);
              }}
            />
            <ActionButton
              label="Demo başvuruyu gönder"
              icon="send-outline"
              onPress={handleApply}
              style={{ flex: 1 }}
            />
          </View>
        ) : (
          <ActionButton
            label="Başvuru oluştur (Demo)"
            icon="paper-plane-outline"
            onPress={() => setShowForm(true)}
          />
        )
      }
    >
      {existingApplication ? (
        <FeedbackBanner
          tone="success"
          message={`Demo başvurun kaydedildi (${existingApplication.submittedAt}). Gerçek başvuru iletimi sonraki aşamalarda eklenecektir.`}
        />
      ) : null}

      <SurfaceCard style={styles.headerCard}>
        <View style={styles.tagsRow}>
          <Tag label={job.type} />
          <Tag label={job.postedAt} />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>{job.title}</Text>
        <Text style={[styles.company, { color: colors.muted }]}>
          {job.company}
        </Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={16} color={colors.muted} />
          <Text style={[styles.locationText, { color: colors.muted }]}>
            {job.location}
          </Text>
        </View>
        <Text style={[styles.salary, { color: colors.primary }]}>
          {job.salary}
        </Text>
      </SurfaceCard>

      <SurfaceCard>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Pozisyon hakkında
        </Text>
        <Text style={[styles.bodyText, { color: colors.text }]}>
          {job.description}
        </Text>
      </SurfaceCard>

      <SurfaceCard>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Aranan özellikler
        </Text>
        {job.requirements.map((req) => (
          <View key={req} style={styles.reqRow}>
            <Ionicons
              name="checkmark-circle-outline"
              size={17}
              color={colors.primary}
            />
            <Text style={[styles.reqText, { color: colors.text }]}>{req}</Text>
          </View>
        ))}
      </SurfaceCard>

      {showForm && !existingApplication ? (
        <SurfaceCard style={styles.formCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Kısa başvuru formu (Demo)
          </Text>
          {error ? (
            <FeedbackBanner
              tone="error"
              message={error}
              onDismiss={() => setError(null)}
            />
          ) : null}
          <Text style={[styles.label, { color: colors.text }]}>
            İletişim bilgisi (kullanıcı adı veya not)
          </Text>
          <TextInput
            value={contactInfo}
            onChangeText={setContactInfo}
            placeholder="@kullanici_adi"
            placeholderTextColor={colors.muted}
            accessibilityLabel="Başvuru iletişim bilgisi"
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
            Kendini kısaca tanıt
          </Text>
          <TextInput
            value={note}
            onChangeText={(value) => {
              setNote(value);
              if (error) setError(null);
            }}
            multiline
            placeholder="Uygun olduğun günleri ve kısa deneyimini yaz..."
            placeholderTextColor={colors.muted}
            accessibilityLabel="Başvuru notu"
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
      ) : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCard: { gap: 8 },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  title: { fontSize: 21, fontWeight: "900", letterSpacing: -0.3 },
  company: { fontSize: 14, fontWeight: "700" },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  locationText: { fontSize: 13 },
  salary: { fontSize: 18, fontWeight: "900", marginTop: 2 },
  sectionTitle: { fontSize: 15, fontWeight: "800" },
  bodyText: { fontSize: 14, lineHeight: 22 },
  reqRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  reqText: { flex: 1, fontSize: 13, lineHeight: 20 },
  formCard: { gap: 10 },
  label: { fontSize: 13, fontWeight: "700" },
  input: {
    height: 46,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 13,
    fontSize: 14,
  },
  textArea: {
    minHeight: 104,
    borderWidth: 1,
    borderRadius: 13,
    padding: 13,
    fontSize: 14,
    lineHeight: 20,
  },
  footerRow: { flexDirection: "row", gap: 10 },
});
