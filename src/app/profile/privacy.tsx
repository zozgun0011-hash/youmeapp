import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function PrivacySettingsScreen() {
  const { colors } = useAppTheme();
  const { privacy, updatePrivacy } = useAppState();

  const items: {
    key: keyof typeof privacy;
    title: string;
    subtitle: string;
  }[] = [
    {
      key: "allowAnonymousMessages",
      title: "Anonim mesajlara izin ver",
      subtitle: "Gizli kimlikle başlatılan demo sohbetleri kabul et.",
    },
    {
      key: "showOnlineStatus",
      title: "Çevrimiçi görünürlük",
      subtitle: "Sohbetlerde aktif durum bilgisini göster.",
    },
    {
      key: "showCityOnProfile",
      title: "Profilde şehir bilgisini göster",
      subtitle: "Profil kartında şehir adın görüntülenir.",
    },
    {
      key: "defaultAnonymousPost",
      title: "Gönderilerde anonim modu varsayılan yap",
      subtitle: "Sosyal sekmesinde yeni gönderi açıldığında anonim seçili gelir.",
    },
  ];

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Gizlilik ve anonimlik"
          subtitle="Görünürlük tercihlerini yönet"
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
              value={privacy[item.key]}
              onValueChange={(value) => updatePrivacy({ [item.key]: value })}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
              accessibilityLabel={item.title}
            />
          </View>
        ))}
      </SurfaceCard>

      <FeedbackBanner
        tone="info"
        message="Gizlilik tercihleri bu aşamada uygulama içinde anında etki gösterir (ör. profilde şehir gösterimi ve varsayılan anonim paylaşım)."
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
