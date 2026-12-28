import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function AccountSettingsScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { profile } = useAppState();
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Hesap ayarları"
          subtitle="Kimlik özeti ve doğrulama durumu"
          fallbackHref="/profile"
        />
      }
    >
      {notice ? (
        <FeedbackBanner
          tone="info"
          message={notice}
          onDismiss={() => setNotice(null)}
        />
      ) : null}

      <SurfaceCard style={styles.card}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Aktif demo profili
        </Text>
        <View style={styles.row}>
          <Text style={[styles.key, { color: colors.muted }]}>Ad soyad</Text>
          <Text style={[styles.val, { color: colors.text }]}>
            {profile.fullName}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.key, { color: colors.muted }]}>
            Kullanıcı adı
          </Text>
          <Text style={[styles.val, { color: colors.text }]}>
            {profile.handle}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.key, { color: colors.muted }]}>Şehir</Text>
          <Text style={[styles.val, { color: colors.text }]}>
            {profile.city || "Belirtilmedi"}
          </Text>
        </View>

        <ActionButton
          label="Profil bilgilerini düzenle"
          icon="create-outline"
          variant="secondary"
          compact
          onPress={() => router.push("/profile/edit")}
        />
      </SurfaceCard>

      <SurfaceCard style={styles.card}>
        <View style={styles.statusRow}>
          <Ionicons
            name="phone-portrait-outline"
            size={20}
            color={colors.primary}
          />
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[styles.statusTitle, { color: colors.text }]}>
              Telefon ve hesap doğrulama
            </Text>
            <Text style={[styles.statusSub, { color: colors.muted }]}>
              Gerçek kullanıcı kaydı ve telefon doğrulaması sonraki backend
              aşamasında devreye alınacaktır.
            </Text>
          </View>
        </View>

        <ActionButton
          label="Doğrulama bilgisi"
          variant="ghost"
          compact
          onPress={() =>
            setNotice(
              "1. aşamada gerçek kayıt/oturum sunucusu bağlı değildir. Tüm profil bilgileri yalnızca yerel demo durumunda tutulur."
            )
          }
        />
      </SurfaceCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12 },
  sectionTitle: { fontSize: 15, fontWeight: "800" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  key: { fontSize: 13 },
  val: { fontSize: 14, fontWeight: "700" },
  statusRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  statusTitle: { fontSize: 14, fontWeight: "800" },
  statusSub: { fontSize: 12, lineHeight: 18 },
});
