import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { Tag } from "../../components/Tag";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();
  const {
    products,
    favoriteProductIds,
    cart,
    cartCount,
    toggleFavoriteProduct,
    addProductToCart,
  } = useAppState();
  const [feedback, setFeedback] = useState<string | null>(null);

  const productId = Array.isArray(id) ? id[0] : id;
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <AppScreen
        edges={["top", "bottom", "left", "right"]}
        header={<ScreenHeader title="Ürün detayı" fallbackHref="/market" />}
      >
        <EmptyState
          icon="cube-outline"
          title="Ürün bulunamadı"
          description="Bu ilan kaldırılmış olabilir. Market ekranına dönerek diğer ürünleri inceleyebilirsin."
          actionLabel="Markete dön"
          onAction={() => router.replace("/market")}
        />
      </AppScreen>
    );
  }

  const isFavorite = favoriteProductIds.includes(product.id);
  const inCartEntry = cart.find((item) => item.productId === product.id);

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Ürün detayı"
          subtitle={product.category}
          fallbackHref="/market"
          rightAction={
            <Pressable
              onPress={() => toggleFavoriteProduct(product.id)}
              accessibilityRole="button"
              accessibilityLabel={
                isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"
              }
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
                name={isFavorite ? "heart" : "heart-outline"}
                size={20}
                color={isFavorite ? colors.like : colors.text}
              />
            </Pressable>
          }
        />
      }
      footer={
        <View style={styles.footerRow}>
          <ActionButton
            label={
              inCartEntry
                ? `Sepette (${inCartEntry.quantity}) · Ekle`
                : "Sepete ekle"
            }
            icon="cart-outline"
            onPress={() => {
              addProductToCart(product.id);
              setFeedback(`"${product.title}" demo sepetine eklendi.`);
            }}
            style={styles.flexBtn}
          />
          <ActionButton
            label={`Sepet (${cartCount})`}
            variant="secondary"
            onPress={() => router.push("/market/cart")}
          />
        </View>
      }
    >
      {feedback ? (
        <FeedbackBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      ) : null}

      <View style={[styles.hero, { backgroundColor: product.tint }]}>
        <Ionicons name="cube-outline" size={56} color="#FFFFFF" />
        <Text style={styles.heroMark}>{product.mark}</Text>
      </View>

      <SurfaceCard style={styles.detailsCard}>
        <View style={styles.tagsRow}>
          <Tag label={product.category} />
          <Tag label={product.condition} />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>
          {product.title}
        </Text>
        <Text style={[styles.price, { color: colors.primary }]}>
          {product.price}
        </Text>

        <View style={styles.metaRow}>
          <Ionicons name="person-outline" size={16} color={colors.muted} />
          <Text style={[styles.metaText, { color: colors.muted }]}>
            Satıcı: {product.seller}
          </Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={16} color={colors.muted} />
          <Text style={[styles.metaText, { color: colors.muted }]}>
            Konum: {product.city}
          </Text>
        </View>
      </SurfaceCard>

      <SurfaceCard>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Ürün açıklaması
        </Text>
        <Text style={[styles.description, { color: colors.text }]}>
          {product.description}
        </Text>
      </SurfaceCard>

      <FeedbackBanner
        tone="info"
        message="Bu aşamada sepete ekleme yerel demo deneyimi içindir. Gerçek sipariş ve ödeme işlemleri henüz aktif değildir."
      />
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
  hero: {
    height: 180,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  heroMark: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 1.4,
  },
  detailsCard: { gap: 10 },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  title: { fontSize: 21, fontWeight: "900", letterSpacing: -0.3 },
  price: { fontSize: 24, fontWeight: "900" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 7 },
  metaText: { fontSize: 13, fontWeight: "600" },
  sectionTitle: { fontSize: 15, fontWeight: "800" },
  description: { fontSize: 14, lineHeight: 22 },
  footerRow: { flexDirection: "row", gap: 10 },
  flexBtn: { flex: 1 },
});
