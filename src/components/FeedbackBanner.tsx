import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "../theme/ThemeProvider";

type Tone = "info" | "success" | "error";

type Props = {
  message: string;
  tone?: Tone;
  onDismiss?: () => void;
};

export function FeedbackBanner({
  message,
  tone = "info",
  onDismiss,
}: Props) {
  const { colors } = useAppTheme();

  const iconName: keyof typeof Ionicons.glyphMap =
    tone === "success"
      ? "checkmark-circle-outline"
      : tone === "error"
        ? "alert-circle-outline"
        : "information-circle-outline";

  const accent = tone === "error" ? colors.danger : colors.primary;

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.banner,
        {
          backgroundColor: colors.surfaceAlt,
          borderColor: tone === "error" ? colors.danger : colors.border,
        },
      ]}
    >
      <Ionicons name={iconName} size={18} color={accent} />
      <Text style={[styles.text, { color: colors.text }]}>{message}</Text>
      {onDismiss ? (
        <Pressable
          onPress={onDismiss}
          accessibilityRole="button"
          accessibilityLabel="Bildirimi kapat"
          hitSlop={8}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
        >
          <Ionicons name="close" size={18} color={colors.muted} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  text: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "600",
  },
});
