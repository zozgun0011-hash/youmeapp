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
import { MarketCategory, ProductItem } from "../../types/app";

const PRODUCT_CATEGORIES: Exclude<MarketCategory, "Tümü">[] = [
  "El emeği",
  "İkinci el",
  "Elektronik",
  "Ev & yaşam",
];

const CONDITIONS: ProductItem["condition"][] = [
  "El yapımı",
  "Yeni",
  "Az kullanılmış",
];

export default function CreateProductScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { profile, publishProduct } = useAppState();

  const [title, setTitle] = useState("");
  const [priceText, setPriceText] = useState("");
  const [category, setCategory] =
    useState<Exclude<MarketCategory, "Tümü">>("El emeği");
  const [condition, setCondition] =
    useState<ProductItem["condition"]>("El yapımı");
  const [city, setCity] = useState(profile.city);
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    const cleanPrice = Number(priceText.replace(/[^\d]/g, ""));
    if (title.trim().length < 3) {
      setError("Lütfen en az 3 karakterlik bir ürün başlığı gir.");
      return;
    }
    if (!Number.isFinite(cleanPrice) || cleanPrice <= 0) {
      setError("Lütfen geçerli bir TL fiyatı gir (ör. 450).");
      return;
    }
    if (description.trim().length < 10) {
      setError("Lütfen en az 10 karakterlik bir ürün açıklaması yaz.");
      return;
    }

    const created = publishProduct({
      title,
      priceValue: cleanPrice,
      category,
      condition,
      city,
      description,
    });

    router.replace({ pathname: "/market/[id]", params: { id: created.id } });
  };

  return (
    <AppScreen
      keyboardAware
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="İlan oluştur"
          subtitle="Yerel market akışına demo ürün ekle"
          fallbackHref="/market"
        />
      }
      footer={
        <ActionButton
          label="Demo ilanı yayınla"
          icon="checkmark-circle-outline"
          onPress={handleSubmit}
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
        <Text style={[styles.label, { color: colors.text }]}>Ürün başlığı</Text>
        <TextInput
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            if (error) setError(null);
          }}
          placeholder="Örn: El dokuma keten çanta"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Ürün başlığı"
          style={[
            styles.input,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.text }]}>Fiyat (₺)</Text>
        <TextInput
          value={priceText}
          onChangeText={(value) => {
            setPriceText(value);
            if (error) setError(null);
          }}
          keyboardType="numeric"
          placeholder="Örn: 650"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Ürün fiyatı"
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
          value={city}
          onChangeText={setCity}
          placeholder="Örn: Kadıköy, İstanbul"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Ürün konumu"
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
        <Text style={[styles.label, { color: colors.text }]}>Kategori</Text>
        <View style={styles.chips}>
          {PRODUCT_CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <Pressable
                key={item}
                onPress={() => setCategory(item)}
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
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.text }]}>Ürün durumu</Text>
        <View style={styles.chips}>
          {CONDITIONS.map((item) => {
            const active = condition === item;
            return (
              <Pressable
                key={item}
                onPress={() => setCondition(item)}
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
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SurfaceCard>

      <SurfaceCard style={styles.card}>
        <Text style={[styles.label, { color: colors.text }]}>Açıklama</Text>
        <TextInput
          value={description}
          onChangeText={(value) => {
            setDescription(value);
            if (error) setError(null);
          }}
          multiline
          placeholder="Ürünün boyutları, malzemesi veya kullanım durumu hakkında bilgi ver."
          placeholderTextColor={colors.muted}
          accessibilityLabel="Ürün açıklaması"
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
        message="Bu ilan yalnızca cihaz içi demo verisi olarak eklenir; gerçek satış ve ödeme altyapısı sonraki aşamalarda kurulacaktır."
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
  textArea: {
    minHeight: 112,
    borderWidth: 1,
    borderRadius: 13,
    padding: 13,
    fontSize: 14,
    lineHeight: 20,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
});
