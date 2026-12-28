import React from "react";
import { useRouter } from "expo-router";
import { AppScreen } from "../components/AppScreen";
import { EmptyState } from "../components/EmptyState";
import { ScreenHeader } from "../components/ScreenHeader";

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={<ScreenHeader title="Sayfa bulunamadı" fallbackHref="/" />}
    >
      <EmptyState
        icon="compass-outline"
        title="Aradığın sayfa mevcut değil"
        description="Bağlantı değişmiş veya kaldırılmış olabilir. Ana ekrana dönerek YouMeApp'i kullanmaya devam edebilirsin."
        actionLabel="Sohbetlere dön"
        onAction={() => router.replace("/")}
      />
    </AppScreen>
  );
}
