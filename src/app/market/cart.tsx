import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { SurfaceCard } from "../../components/SurfaceCard";
import { formatCurrencyTRY } from "../../state/appLogic";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function CartScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const {
    cart,
    products,
    cartCount,
    cartSubtotalFormatted,
    changeCartQuantity,
    clearCart,
  } = useAppState();
  const [demoNoticeVisible, setDemoNoticeVisible] = useState(false);

  const items = cart
    .map((entry) => {
      const product = products.find((p) => p.id === entry.productId);
      return product ? { product, quantity: entry.quantity } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <AppScreen
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title="Sepetim"
          subtitle={`${cartCount} ürün · Demo sepeti`}
          fallbackHref="/market"
          rightAction={
            items.length > 0 ? (
              <Pressable
                onPress={clearCart}
                accessibilityRole="button"
                accessibilityLabel="Sepeti temizle"
                style={({ pressed }) => [
                  styles.clearBtn,
                  { borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Text style={[styles.clearBtnText, { color: colors.danger }]}>
                  Temizle
                </Text>
              </Pressable>
            ) : null
          }
        />
      }
      footer={
        items.length > 0 ? (
          <View style={styles.footer}>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.muted }]}>
                Tahmini demo toplamı
              </Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>
                {cartSubtotalFormatted}
              </Text>
            </View>
            <ActionButton
              label="Ödeme ve sipariş bilgisi (Demo)"
              icon="information-circle-outline"
              onPress={() => setDemoNoticeVisible(true)}
            />
          </View>
        ) : undefined
      }
    >
      <FeedbackBanner
        tone="info"
        message="Bu sepet yalnızca 1. aşama arayüz önizlemesidir. Gerçek ödeme, kart tahsilatı veya sipariş oluşturma işlemi yapılmaz."
      />

      {demoNoticeVisible ? (
        <FeedbackBanner
          tone="info"
          message="Gerçek sipariş ve ödeme akışı sonraki aşamalarda lisanslı ödeme kuruluşu ve sunucu doğrulamasıyla eklenecektir."
          onDismiss={() => setDemoNoticeVisible(false)}
        />
      ) : null}

      {items.length === 0 ? (
        <EmptyState
          icon="cart-outline"
          title="Sepetin şu an boş"
          description="Market ekranındaki ürünlerden beğendiklerini demo sepetine ekleyerek miktar ve toplam kontrolünü deneyebilirsin."
          actionLabel="Markete dön"
          onAction={() => router.replace("/market")}
        />
      ) : (
        <View style={styles.list}>
          {items.map(({ product, quantity }) => (
            <SurfaceCard key={product.id} style={styles.itemCard}>
              <View style={styles.itemTop}>
                <View
                  style={[styles.thumb, { backgroundColor: product.tint }]}
                >
                  <Ionicons name="cube-outline" size={24} color="#FFFFFF" />
                </View>
                <View style={styles.itemCopy}>
                  <Text style={[styles.itemTitle, { color: colors.text }]}>
                    {product.title}
                  </Text>
                  <Text style={[styles.itemSeller, { color: colors.muted }]}>
                    {product.seller} · {product.price}
                  </Text>
                  <Text style={[styles.lineTotal, { color: colors.primary }]}>
                    Ara toplam: {formatCurrencyTRY(product.priceValue * quantity)}
                  </Text>
                </View>
              </View>

              <View
                style={[styles.qtyRow, { borderTopColor: colors.border }]}
              >
                <Pressable
                  onPress={() => changeCartQuantity(product.id, -quantity)}
                  accessibilityRole="button"
                  accessibilityLabel={`${product.title} sepetten kaldır`}
                  style={({ pressed }) => [
                    styles.removeBtn,
                    { opacity: pressed ? 0.65 : 1 },
                  ]}
                >
                  <Ionicons
                    name="trash-outline"
                    size={16}
                    color={colors.danger}
                  />
                  <Text style={[styles.removeText, { color: colors.danger }]}>
                    Kaldır
                  </Text>
                </Pressable>

                <View style={styles.stepper}>
                  <Pressable
                    onPress={() => changeCartQuantity(product.id, -1)}
                    accessibilityRole="button"
                    accessibilityLabel={`${product.title} adedini azalt`}
                    style={({ pressed }) => [
                      styles.stepBtn,
                      {
                        backgroundColor: colors.surfaceAlt,
                        borderColor: colors.border,
                        opacity: pressed ? 0.72 : 1,
                      },
                    ]}
                  >
                    <Ionicons name="remove" size={18} color={colors.text} />
                  </Pressable>
                  <Text style={[styles.qtyText, { color: colors.text }]}>
                    {quantity}
                  </Text>
                  <Pressable
                    onPress={() => changeCartQuantity(product.id, 1)}
                    accessibilityRole="button"
                    accessibilityLabel={`${product.title} adedini artır`}
                    style={({ pressed }) => [
                      styles.stepBtn,
                      {
                        backgroundColor: colors.surfaceAlt,
                        borderColor: colors.border,
                        opacity: pressed ? 0.72 : 1,
                      },
                    ]}
                  >
                    <Ionicons name="add" size={18} color={colors.text} />
                  </Pressable>
                </View>
              </View>
            </SurfaceCard>
          ))}
        </View>
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  clearBtn: {
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  clearBtnText: { fontSize: 12, fontWeight: "700" },
  list: { gap: 12 },
  itemCard: { gap: 12 },
  itemTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  thumb: {
    width: 58,
    height: 58,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  itemCopy: { flex: 1, gap: 3 },
  itemTitle: { fontSize: 15, fontWeight: "800" },
  itemSeller: { fontSize: 12 },
  lineTotal: { fontSize: 13, fontWeight: "800" },
  qtyRow: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  removeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 6,
  },
  removeText: { fontSize: 12, fontWeight: "700" },
  stepper: { flexDirection: "row", alignItems: "center", gap: 12 },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: { fontSize: 15, fontWeight: "800", minWidth: 20, textAlign: "center" },
  footer: { gap: 10 },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: { fontSize: 13, fontWeight: "600" },
  summaryValue: { fontSize: 20, fontWeight: "900" },
});
