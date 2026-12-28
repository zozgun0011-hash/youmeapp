import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { Tag } from "../../components/Tag";
import { ThemeMode } from "../../theme/palette";
import { useAppTheme } from "../../theme/ThemeProvider";

const THEME_OPTIONS: {
  value: ThemeMode;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    value: "system",
    title: "Sistem teması",
    description: "Cihazının açık veya koyu görünümünü otomatik takip eder.",
    icon: "phone-portrait-outline",
  },
  {
    value: "light",
    title: "Açık tema",
    description: "Ferah açık yeşil-gri yüzeyler ve yüksek okunabilirlik.",
    icon: "sunny-outline",
  },
  {
    value: "dark",
    title: "Koyu tema",
    description: "Koyu yeşil-siyah arka plan ile göz yormayan gece deneyimi.",
    icon: "moon-outline",
  },
];

export default function ThemeSettingsScreen() {
  const { colors, mode, resolvedTheme, setMode } = useAppTheme();

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Tema ve görünüm"
          subtitle={`Aktif görünüm: ${resolvedTheme === "dark" ? "Koyu" : "Açık"}`}
          fallbackHref="/profile"
        />
      }
    >
      <View style={styles.list}>
        {THEME_OPTIONS.map((option) => {
          const active = mode === option.value;
          return (
            <Pressable
              key={option.value}
              onPress={() => setMode(option.value)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
            >
              <SurfaceCard
                style={[
                  styles.optionCard,
                  { borderColor: active ? colors.primary : colors.border },
                ]}
              >
                <View
                  style={[
                    styles.iconWrap,
                    { backgroundColor: colors.surfaceAlt },
                  ]}
                >
                  <Ionicons
                    name={option.icon}
                    size={21}
                    color={active ? colors.primary : colors.muted}
                  />
                </View>
                <View style={styles.copy}>
                  <Text style={[styles.title, { color: colors.text }]}>
                    {option.title}
                  </Text>
                  <Text style={[styles.desc, { color: colors.muted }]}>
                    {option.description}
                  </Text>
                </View>
                <Ionicons
                  name={active ? "checkmark-circle" : "ellipse-outline"}
                  size={22}
                  color={active ? colors.primary : colors.muted}
                />
              </SurfaceCard>
            </Pressable>
          );
        })}
      </View>

      <SurfaceCard style={styles.previewCard}>
        <Text style={[styles.previewTitle, { color: colors.text }]}>
          Canlı palet önizlemesi
        </Text>
        <View style={styles.previewRow}>
          <Tag label="YouMeApp Yeşil" />
          <View
            style={[styles.primarySample, { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.sampleText, { color: colors.onPrimary }]}>
              Birincil Buton
            </Text>
          </View>
        </View>
        <Text style={[styles.desc, { color: colors.muted }]}>
          Tema seçimin tüm sekmelere ve detay ekranlarına anında uygulanır.
        </Text>
      </SurfaceCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  list: { gap: 10 },
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1, gap: 3 },
  title: { fontSize: 15, fontWeight: "800" },
  desc: { fontSize: 12, lineHeight: 18 },
  previewCard: { gap: 10 },
  previewTitle: { fontSize: 14, fontWeight: "800" },
  previewRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  primarySample: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  sampleText: { fontSize: 12, fontWeight: "800" },
});
