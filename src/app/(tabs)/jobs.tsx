import React, { useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { SectionHeading } from "../../components/SectionHeading";
import { SurfaceCard } from "../../components/SurfaceCard";
import { Tag } from "../../components/Tag";
import { JOB_WORK_TYPES } from "../../data/demoData";
import { filterJobs, normalizeTurkish } from "../../state/appLogic";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";
import { JobWorkType } from "../../types/app";

export default function JobsScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const {
    jobs,
    candidates,
    savedJobIds,
    savedCandidateIds,
    applications,
    toggleSaveJob,
    toggleSaveCandidate,
  } = useAppState();

  const [tab, setTab] = useState<"find" | "hire">("find");
  const [query, setQuery] = useState("");
  const [workType, setWorkType] = useState<JobWorkType>("Tümü");
  const [savedOnly, setSavedOnly] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const visibleJobs = useMemo(
    () => filterJobs(jobs, query, workType, savedOnly, savedJobIds),
    [jobs, query, workType, savedOnly, savedJobIds]
  );

  const employerJobs = useMemo(
    () => jobs.filter((job) => job.isEmployerDemo),
    [jobs]
  );

  const visibleCandidates = useMemo(() => {
    const q = normalizeTurkish(query);
    return candidates.filter((candidate) => {
      const matchesType =
        workType === "Tümü" || candidate.availability === workType;
      const matchesQuery =
        !q ||
        normalizeTurkish(candidate.name).includes(q) ||
        normalizeTurkish(candidate.role).includes(q) ||
        normalizeTurkish(candidate.location).includes(q) ||
        candidate.skills.some((s) => normalizeTurkish(s).includes(q));
      return matchesType && matchesQuery;
    });
  }, [candidates, query, workType]);

  const resetFilters = () => {
    setQuery("");
    setWorkType("Tümü");
    setSavedOnly(false);
  };

  return (
    <AppScreen>
      <SectionHeading
        title="İş fırsatları"
        subtitle="İş bul veya doğru çalışma arkadaşını keşfet."
      />

      {feedback ? (
        <FeedbackBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      ) : null}

      <View style={[styles.segment, { backgroundColor: colors.surfaceAlt }]}>
        <Pressable
          onPress={() => setTab("find")}
          accessibilityRole="button"
          accessibilityState={{ selected: tab === "find" }}
          style={({ pressed }) => [
            styles.segmentButton,
            tab === "find" && { backgroundColor: colors.primary },
            { opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Text
            style={{
              color: tab === "find" ? colors.onPrimary : colors.muted,
              fontWeight: "800",
              fontSize: 13,
            }}
          >
            İş arıyorum
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab("hire")}
          accessibilityRole="button"
          accessibilityState={{ selected: tab === "hire" }}
          style={({ pressed }) => [
            styles.segmentButton,
            tab === "hire" && { backgroundColor: colors.primary },
            { opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Text
            style={{
              color: tab === "hire" ? colors.onPrimary : colors.muted,
              fontWeight: "800",
              fontSize: 13,
            }}
          >
            İşçi arıyorum
          </Text>
        </Pressable>
      </View>

      <View
        style={[
          styles.search,
          { backgroundColor: colors.input, borderColor: colors.border },
        ]}
      >
        <Ionicons name="search-outline" size={18} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={
            tab === "find"
              ? "Pozisyon, şirket veya konum ara"
              : "Aday adı, uzmanlık veya beceri ara"
          }
          placeholderTextColor={colors.muted}
          accessibilityLabel={
            tab === "find" ? "İş ilanlarında ara" : "Adaylarda ara"
          }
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

      <View style={styles.filtersRow}>
        {JOB_WORK_TYPES.map((type) => {
          const active = workType === type;
          return (
            <Pressable
              key={type}
              onPress={() => setWorkType(type)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [
                styles.filterChip,
                {
                  backgroundColor: active ? colors.primary : colors.surface,
                  borderColor: active ? colors.primary : colors.border,
                  opacity: pressed ? 0.78 : 1,
                },
              ]}
            >
              <Text
                style={{
                  color: active ? colors.onPrimary : colors.muted,
                  fontSize: 12,
                  fontWeight: "700",
                }}
              >
                {type}
              </Text>
            </Pressable>
          );
        })}

        {tab === "find" ? (
          <Pressable
            onPress={() => setSavedOnly((prev) => !prev)}
            accessibilityRole="button"
            accessibilityState={{ selected: savedOnly }}
            style={({ pressed }) => [
              styles.filterChip,
              styles.savedChip,
              {
                backgroundColor: savedOnly ? colors.surfaceAlt : colors.surface,
                borderColor: savedOnly ? colors.primary : colors.border,
                opacity: pressed ? 0.78 : 1,
              },
            ]}
          >
            <Ionicons
              name={savedOnly ? "bookmark" : "bookmark-outline"}
              size={14}
              color={savedOnly ? colors.primary : colors.muted}
            />
            <Text
              style={{
                color: savedOnly ? colors.text : colors.muted,
                fontSize: 12,
                fontWeight: "700",
              }}
            >
              Kaydedilen ({savedJobIds.length})
            </Text>
          </Pressable>
        ) : null}
      </View>

      {tab === "find" ? (
        <>
          <Text style={[styles.heading, { color: colors.text }]}>
            {savedOnly ? "Kaydedilen ilanlar" : "Sana uygun ilanlar"} (
            {visibleJobs.length})
          </Text>

          {visibleJobs.map((job) => {
            const isSaved = savedJobIds.includes(job.id);
            const hasApplied = Boolean(applications[job.id]);

            return (
              <SurfaceCard key={job.id}>
                <View style={styles.jobTop}>
                  <Pressable
                    onPress={() =>
                      router.push({
                        pathname: "/jobs/[id]",
                        params: { id: job.id },
                      })
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`${job.title} ilan detayını aç`}
                    style={({ pressed }) => [
                      styles.jobTopClickable,
                      { opacity: pressed ? 0.8 : 1 },
                    ]}
                  >
                    <View
                      style={[
                        styles.jobIcon,
                        { backgroundColor: colors.surfaceAlt },
                      ]}
                    >
                      <Ionicons
                        name="briefcase-outline"
                        color={colors.primary}
                        size={21}
                      />
                    </View>
                    <View style={{ flex: 1, gap: 3 }}>
                      <Text style={[styles.jobTitle, { color: colors.text }]}>
                        {job.title}
                      </Text>
                      <Text style={[styles.company, { color: colors.muted }]}>
                        {job.company} · {job.postedAt}
                      </Text>
                    </View>
                  </Pressable>
                  <Pressable
                    onPress={() => toggleSaveJob(job.id)}
                    accessibilityRole="button"
                    accessibilityLabel={
                      isSaved
                        ? `${job.title} kaydını kaldır`
                        : `${job.title} ilanını kaydet`
                    }
                    hitSlop={8}
                    style={({ pressed }) => [
                      styles.bookmarkBtn,
                      { opacity: pressed ? 0.65 : 1 },
                    ]}
                  >
                    <Ionicons
                      name={isSaved ? "bookmark" : "bookmark-outline"}
                      color={isSaved ? colors.primary : colors.muted}
                      size={20}
                    />
                  </Pressable>
                </View>

                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: "/jobs/[id]",
                      params: { id: job.id },
                    })
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`${job.title} detay ve başvuru`}
                  style={({ pressed }) => [
                    styles.jobBodyClickable,
                    { opacity: pressed ? 0.82 : 1 },
                  ]}
                >
                  <View style={styles.meta}>
                    <Tag label={job.type} />
                    <View style={styles.locationRow}>
                      <Ionicons
                        name="location-outline"
                        size={14}
                        color={colors.muted}
                      />
                      <Text style={[styles.metaText, { color: colors.muted }]}>
                        {job.location}
                      </Text>
                    </View>
                    {hasApplied ? <Tag label="Başvuruldu (Demo)" /> : null}
                  </View>

                  <View style={styles.salaryRow}>
                    <Text style={[styles.salary, { color: colors.primary }]}>
                      {job.salary}
                    </Text>
                    <Text style={[styles.detailLink, { color: colors.muted }]}>
                      Detay ve başvuru →
                    </Text>
                  </View>
                </Pressable>
              </SurfaceCard>
            );
          })}

          {visibleJobs.length === 0 ? (
            <EmptyState
              icon="briefcase-outline"
              title="Uygun iş ilanı bulunamadı"
              description="Arama veya çalışma şekli filtresine uyan ilan yok. Filtreleri sıfırlayarak tüm ilanları görebilirsin."
              actionLabel="Filtreleri temizle"
              onAction={resetFilters}
            />
          ) : null}
        </>
      ) : (
        <>
          <Pressable
            onPress={() => router.push("/jobs/create")}
            accessibilityRole="button"
            accessibilityLabel="Yeni iş ilanı oluştur"
            style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
          >
            <SurfaceCard style={styles.employerCta}>
              <View
                style={[styles.jobIcon, { backgroundColor: colors.surfaceAlt }]}
              >
                <Ionicons name="add" size={24} color={colors.primary} />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={[styles.jobTitle, { color: colors.text }]}>
                  Yeni iş ilanı oluştur
                </Text>
                <Text style={[styles.company, { color: colors.muted }]}>
                  İşveren demo ilanı yayınla ve aday havuzunu incele.
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </SurfaceCard>
          </Pressable>

          <Text style={[styles.heading, { color: colors.text }]}>
            Öne çıkan aday profilleri ({visibleCandidates.length})
          </Text>

          {visibleCandidates.map((candidate) => {
            const isSaved = savedCandidateIds.includes(candidate.id);
            return (
              <SurfaceCard key={candidate.id} style={styles.candidateCard}>
                <View style={styles.jobTop}>
                  <View
                    style={[
                      styles.candAvatar,
                      { backgroundColor: candidate.color },
                    ]}
                  >
                    <Text style={styles.candAvatarText}>
                      {candidate.initials}
                    </Text>
                  </View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={[styles.jobTitle, { color: colors.text }]}>
                      {candidate.name}
                    </Text>
                    <Text style={[styles.company, { color: colors.muted }]}>
                      {candidate.role}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => toggleSaveCandidate(candidate.id)}
                    accessibilityRole="button"
                    accessibilityLabel={
                      isSaved
                        ? `${candidate.name} aday kaydını kaldır`
                        : `${candidate.name} adayını kaydet`
                    }
                    style={({ pressed }) => [
                      styles.bookmarkBtn,
                      { opacity: pressed ? 0.65 : 1 },
                    ]}
                  >
                    <Ionicons
                      name={isSaved ? "bookmark" : "bookmark-outline"}
                      size={20}
                      color={isSaved ? colors.primary : colors.muted}
                    />
                  </Pressable>
                </View>

                <View style={styles.meta}>
                  <Tag label={candidate.availability} />
                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location-outline"
                      size={14}
                      color={colors.muted}
                    />
                    <Text style={[styles.metaText, { color: colors.muted }]}>
                      {candidate.location} · {candidate.experience}
                    </Text>
                  </View>
                </View>

                <View style={styles.skillsRow}>
                  {candidate.skills.map((skill) => (
                    <View
                      key={skill}
                      style={[
                        styles.skillBadge,
                        {
                          backgroundColor: colors.surfaceAlt,
                          borderColor: colors.border,
                        },
                      ]}
                    >
                      <Text style={[styles.skillText, { color: colors.text }]}>
                        {skill}
                      </Text>
                    </View>
                  ))}
                </View>

                <ActionButton
                  label="Görüşme notu kaydet (Demo)"
                  variant="secondary"
                  compact
                  onPress={() =>
                    setFeedback(
                      `${candidate.name} için demo görüşme daveti notu alındı. Gerçek iletişim sonraki aşamada açılacaktır.`
                    )
                  }
                />
              </SurfaceCard>
            );
          })}

          {visibleCandidates.length === 0 ? (
            <EmptyState
              icon="people-outline"
              title="Eşleşen aday bulunamadı"
              description="Arama kriterine uyan aday profili bulunamadı. Filtreyi temizleyerek tüm adayları görebilirsin."
              actionLabel="Filtreleri temizle"
              onAction={resetFilters}
            />
          ) : null}

          <Text style={[styles.heading, { color: colors.text }]}>
            İşveren demo ilanların ({employerJobs.length})
          </Text>
          {employerJobs.map((job) => (
            <Pressable
              key={job.id}
              onPress={() =>
                router.push({ pathname: "/jobs/[id]", params: { id: job.id } })
              }
              accessibilityRole="button"
              style={({ pressed }) => ({ opacity: pressed ? 0.82 : 1 })}
            >
              <SurfaceCard>
                <Text style={[styles.jobTitle, { color: colors.text }]}>
                  {job.title}
                </Text>
                <Text style={[styles.company, { color: colors.muted }]}>
                  {job.company} · {job.location} · {job.type}
                </Text>
                <Text style={[styles.salary, { color: colors.primary }]}>
                  {job.salary}
                </Text>
              </SurfaceCard>
            </Pressable>
          ))}
        </>
      )}

      <Text style={[styles.note, { color: colors.muted }]}>
        İlanlar, aday profilleri ve başvurular bu aşamada yerel demo verisiyle
        çalışır.
      </Text>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  segment: { padding: 4, borderRadius: 14, flexDirection: "row", gap: 4 },
  segmentButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  search: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 9,
  },
  searchInput: { flex: 1, fontSize: 14 },
  filtersRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  filterChip: {
    borderWidth: 1,
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  savedChip: { flexDirection: "row", alignItems: "center", gap: 5 },
  heading: { fontSize: 16, fontWeight: "800" },
  employerCta: { flexDirection: "row", alignItems: "center", gap: 12 },
  jobTop: { flexDirection: "row", alignItems: "center", gap: 11 },
  jobTopClickable: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  jobBodyClickable: { gap: 10 },
  jobIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  jobTitle: { fontSize: 15, fontWeight: "800" },
  company: { fontSize: 12 },
  bookmarkBtn: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
  },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { fontSize: 12 },
  salaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  salary: { fontSize: 14, fontWeight: "900" },
  detailLink: { fontSize: 12, fontWeight: "700" },
  candidateCard: { gap: 11 },
  candAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  candAvatarText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  skillsRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  skillBadge: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  skillText: { fontSize: 12, fontWeight: "600" },
  note: { fontSize: 12, lineHeight: 18 },
});
