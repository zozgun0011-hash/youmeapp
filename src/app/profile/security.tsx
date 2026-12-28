import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Switch, Text, View } from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function SecuritySupportScreen() {
  const { colors } = useAppTheme();
  const { security, updateSecurity } = useAppState();

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Güvenlik ve destek"
          subtitle="Hesap güvenliği taslağı ve yardım bilgileri"
          fallbackHref="/profile"
        />
      }
    >
      <SurfaceCard style={styles.card}>
        <View
          style={[
            styles.row,
            {
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: colors.border,
            },
          ]}
        >
          <View style={styles.copy}>
            <Text style={[styles.title, { color: colors.text }]}>
              İki adımlı doğrulama (Taslak)
            </Text>
            <Text style={[styles.sub, { color: colors.muted }]}>
              Kimlik doğrulama servisi bağlandığında ek güvenlik adımı ister.
            </Text>
          </View>
          <Switch
            value={security.twoStepDemoEnabled}
            onValueChange={(value) =>
              updateSecurity({ twoStepDemoEnabled: value })
            }
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
            accessibilityLabel="İki adımlı doğrulama taslağı"
          />
        </View>

        <View style={styles.row}>
          <View style={styles.copy}>
            <Text style={[styles.title, { color: colors.text }]}>
              Yeni cihaz giriş uyarıları (Taslak)
            </Text>
            <Text style={[styles.sub, { color: colors.muted }]}>
              Farklı cihazdan oturum açıldığında bilgilendirme tercihi.
            </Text>
          </View>
          <Switch
            value={security.loginAlertsDemoEnabled}
            onValueChange={(value) =>
              updateSecurity({ loginAlertsDemoEnabled: value })
            }
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
            accessibilityLabel="Yeni cihaz giriş uyarıları taslağı"
          />
        </View>
      </SurfaceCard>

      <SurfaceCard style={styles.helpCard}>
        <View style={styles.helpHeader}>
          <Ionicons
            name="help-circle-outline"
            size={21}
            color={colors.primary}
          />
          <Text style={[styles.helpTitle, { color: colors.text }]}>
            YouMeApp Yardım ve Topluluk İlkeleri
          </Text>
        </View>
        <Text style={[styles.helpText, { color: colors.muted }]}>
          • Saygılı iletişim: Hem açık hem anonim sohbetlerde topluluk
          kurallarına uyulması beklenir.
        </Text>
        <Text style={[styles.helpText, { color: colors.muted }]}>
          • Şeffaf geliştirme: 1. aşama tamamen yerel demo verisiyle çalışır;
          gerçek kullanıcı kaydı, sunucu mesajlaşması ve ödeme altyapısı sonraki
          aşamalarda eklenecektir.
        </Text>
      </SurfaceCard>

      <FeedbackBanner
        tone="info"
        message="Güvenlik oturum yönetimi ve canlı destek kanalı sonraki backend aşamasında aktif edilecektir."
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
  helpCard: { gap: 10 },
  helpHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  helpTitle: { fontSize: 14, fontWeight: "800" },
  helpText: { fontSize: 13, lineHeight: 20 },
});
