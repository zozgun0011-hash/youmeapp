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
import { MARKET_CATEGORIES } from "../../data/demoData";
import { filterProducts } from "../../state/appLogic";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";
import { MarketCategory } from "../../types/app";

export default function MarketScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const {
    products,
    favoriteProductIds,
    cartCount,
    toggleFavoriteProduct,
    addProductToCart,
  } = useAppState();

  const [selected, setSelected] = useState<MarketCategory>("Tümü");
  const [query, setQuery] = useState("");
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      filterProducts(
        products,
        selected,
        query,
        favoriteOnly,
        favoriteProductIds
      ),
    [products, selected, query, favoriteOnly, favoriteProductIds]
  );

  const handleResetFilters = () => {
    setSelected("Tümü");
    setQuery("");
    setFavoriteOnly(false);
  };

  return (
    <AppScreen>
      <SectionHeading
        title="Market"
        subtitle="Üret, keşfet ve güvenle alışverişi planla."
        action={
          <Pressable
            onPress={() => router.push("/market/cart")}
            accessibilityRole="button"
            accessibilityLabel={`Sepeti aç (${cartCount} ürün)`}
            style={({ pressed }) => [
              styles.cartButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
          >
            <Ionicons name="cart-outline" size={20} color={colors.text} />
            <Text style={[styles.cartText, { color: colors.text }]}>Sepet</Text>
            {cartCount > 0 ? (
              <View
                style={[styles.cartBadge, { backgroundColor: colors.primary }]}
              >
                <Text
                  style={[styles.cartBadgeText, { color: colors.onPrimary }]}
                >
                  {cartCount}
                </Text>
              </View>
            ) : null}
          </Pressable>
        }
      />

      {feedback ? (
        <FeedbackBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      ) : null}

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
          placeholder="Ürün, kategori, satıcı veya şehir ara"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Ürün veya kategori ara"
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

      <View style={styles.categories}>
        {MARKET_CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <Pressable
              key={category}
              onPress={() => setSelected(category)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [
                styles.category,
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
                {category}
              </Text>
            </Pressable>
          );
        })}

        <Pressable
          onPress={() => setFavoriteOnly((prev) => !prev)}
          accessibilityRole="button"
          accessibilityState={{ selected: favoriteOnly }}
          style={({ pressed }) => [
            styles.category,
            styles.favChip,
            {
              backgroundColor: favoriteOnly ? colors.surfaceAlt : colors.surface,
              borderColor: favoriteOnly ? colors.primary : colors.border,
              opacity: pressed ? 0.78 : 1,
            },
          ]}
        >
          <Ionicons
            name={favoriteOnly ? "heart" : "heart-outline"}
            size={14}
            color={favoriteOnly ? colors.like : colors.muted}
          />
          <Text
            style={{
              color: favoriteOnly ? colors.text : colors.muted,
              fontSize: 12,
              fontWeight: "700",
            }}
          >
            Favoriler ({favoriteProductIds.length})
          </Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => router.push("/market/create")}
        accessibilityRole="button"
        accessibilityLabel="Yeni ürün ilanı oluştur"
        style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
      >
        <SurfaceCard style={styles.sellCard}>
          <View
            style={[styles.sellIcon, { backgroundColor: colors.surfaceAlt }]}
          >
            <Ionicons name="add" size={24} color={colors.primary} />
          </View>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[styles.sellTitle, { color: colors.text }]}>
              Ürününü satışa çıkar
            </Text>
            <Text style={[styles.sellSub, { color: colors.muted }]}>
              Demo ilanını oluştur, yerel market listesinde hemen gör.
            </Text>
          </View>
          <Ionicons name="chevron-forward" color={colors.muted} size={18} />
        </SurfaceCard>
      </Pressable>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>
          {favoriteOnly ? "Favori ürünler" : "Öne çıkan ürünler"} ({visible.length})
        </Text>
      </View>

      <View style={styles.productList}>
        {visible.map((product) => {
          const isFavorite = favoriteProductIds.includes(product.id);
          return (
            <SurfaceCard key={product.id} style={styles.productCard}>
              <View style={styles.productMainRow}>
                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: "/market/[id]",
                      params: { id: product.id },
                    })
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`${product.title} detayını aç`}
                  style={({ pressed }) => [
                    styles.productClickable,
                    { opacity: pressed ? 0.82 : 1 },
                  ]}
                >
                  <View
                    style={[
                      styles.productVisual,
                      { backgroundColor: product.tint },
                    ]}
                  >
                    <Ionicons name="cube-outline" size={34} color="#FFFFFF" />
                    <Text style={styles.visualLabel}>{product.mark}</Text>
                  </View>

                  <View style={styles.productInfo}>
                    <Tag label={product.category} />
                    <Text
                      numberOfLines={2}
                      style={[styles.productTitle, { color: colors.text }]}
                    >
                      {product.title}
                    </Text>
                    <Text style={[styles.seller, { color: colors.muted }]}>
                      {product.seller} · {product.city}
                    </Text>
                    <Text style={[styles.price, { color: colors.primary }]}>
                      {product.price}
                    </Text>
                  </View>
                </Pressable>

                <Pressable
                  onPress={() => toggleFavoriteProduct(product.id)}
                  accessibilityRole="button"
                  accessibilityLabel={
                    isFavorite
                      ? `${product.title} favorilerden çıkar`
                      : `${product.title} favorilere ekle`
                  }
                  hitSlop={8}
                  style={({ pressed }) => [
                    styles.favBtn,
                    { opacity: pressed ? 0.65 : 1 },
                  ]}
                >
                  <Ionicons
                    name={isFavorite ? "heart" : "heart-outline"}
                    size={20}
                    color={isFavorite ? colors.like : colors.muted}
                  />
                </Pressable>
              </View>

              <View
                style={[styles.cardFooter, { borderTopColor: colors.border }]}
              >
                <ActionButton
                  label="Detayı gör"
                  variant="secondary"
                  compact
                  onPress={() =>
                    router.push({
                      pathname: "/market/[id]",
                      params: { id: product.id },
                    })
                  }
                  style={styles.footerBtn}
                />
                <ActionButton
                  label="Sepete ekle"
                  icon="cart-outline"
                  compact
                  onPress={() => {
                    addProductToCart(product.id);
                    setFeedback(`"${product.title}" demo sepetine eklendi.`);
                  }}
                  style={styles.footerBtn}
                />
              </View>
            </SurfaceCard>
          );
        })}

        {visible.length === 0 ? (
          <EmptyState
            icon="storefront-outline"
            title="Bu filtrede ürün bulunamadı"
            description="Seçtiğin kategori veya arama ifadesiyle eşleşen ürün yok. Filtreleri sıfırlayarak tüm ürünleri görebilirsin."
            actionLabel="Filtreleri temizle"
            onAction={handleResetFilters}
          />
        ) : null}
      </View>

      <Text style={[styles.note, { color: colors.muted }]}>
        Örnek ürünler ve sepet işlemleri yerel demo verisidir. Gerçek sipariş ve
        ödeme sistemi sonraki aşamalarda güvenli sunucu altyapısıyla eklenecektir.
      </Text>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  cartButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    minHeight: 42,
  },
  cartText: { fontSize: 13, fontWeight: "700" },
  cartBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  cartBadgeText: { fontSize: 11, fontWeight: "900" },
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
  categories: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  category: {
    borderWidth: 1,
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  favChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  sellCard: { flexDirection: "row", alignItems: "center", padding: 12 },
  sellIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  sellTitle: { fontSize: 14, fontWeight: "800" },
  sellSub: { fontSize: 12, lineHeight: 17 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionLabel: { fontSize: 16, fontWeight: "800" },
  productList: { gap: 12 },
  productCard: { padding: 12, gap: 12 },
  productMainRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  productClickable: { flex: 1, flexDirection: "row", gap: 13 },
  productVisual: {
    width: 104,
    minHeight: 112,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 6,
  },
  visualLabel: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.6,
    textAlign: "center",
  },
  productInfo: { flex: 1, justifyContent: "center", gap: 5 },
  favBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  productTitle: { fontSize: 15, fontWeight: "800" },
  seller: { fontSize: 12 },
  price: { fontSize: 18, fontWeight: "900" },
  cardFooter: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
    flexDirection: "row",
    gap: 10,
  },
  footerBtn: { flex: 1 },
  note: { fontSize: 12, lineHeight: 18 },
});
