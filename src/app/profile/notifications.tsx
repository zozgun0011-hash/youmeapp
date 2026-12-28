import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function NotificationSettingsScreen() {
  const { colors } = useAppTheme();
  const { notifications, updateNotifications } = useAppState();

  const items: {
    key: keyof typeof notifications;
    title: string;
    subtitle: string;
  }[] = [
    {
      key: "chatMessages",
      title: "Sohbet mesajları",
      subtitle: "Yeni gelen mesajlar için bildirim tercihi.",
    },
    {
      key: "socialActivity",
      title: "Sosyal etkileşimler",
      subtitle: "Gönderi beğenileri ve yeni yorumlar.",
    },
    {
      key: "marketUpdates",
      title: "Market güncellemeleri",
      subtitle: "Favori ürünler ve yeni ilan hatırlatmaları.",
    },
    {
      key: "jobAlerts",
      title: "İş ilanı uyarıları",
      subtitle: "Kaydedilen ilanlar ve uygun fırsat özetleri.",
    },
  ];

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Bildirim ayarları"
          subtitle="Hangi modüllerden haber almak istediğini seç"
          fallbackHref="/profile"
        />
      }
    >
      <SurfaceCard style={styles.card}>
        {items.map((item, idx) => (
          <View
            key={item.key}
            style={[
              styles.row,
              idx < items.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: colors.border,
              },
            ]}
          >
            <View style={styles.copy}>
              <Text style={[styles.title, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.sub, { color: colors.muted }]}>
                {item.subtitle}
              </Text>
            </View>
            <Switch
              value={notifications[item.key]}
              onValueChange={(value) =>
                updateNotifications({ [item.key]: value })
              }
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
              accessibilityLabel={item.title}
            />
          </View>
        ))}
      </SurfaceCard>

      <FeedbackBanner
        tone="info"
        message="Bu tercihler yerel demo ayarları olarak saklanır. Canlı anlık bildirim (push) servisi sonraki aşamalarda kurulacaktır."
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: { paddingVertical: 4, gap: 0 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },
  copy: { flex: 1, gap: 3 },
  title: { fontSize: 14, fontWeight: "700" },
  sub: { fontSize: 12, lineHeight: 17 },
});
