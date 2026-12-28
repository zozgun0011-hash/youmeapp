import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";
import { useAppTheme } from "../theme/ThemeProvider";

type Variant = "primary" | "secondary" | "ghost" | "danger";

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function ActionButton({
  label,
  onPress,
  variant = "primary",
  icon,
  disabled = false,
  loading = false,
  compact = false,
  style,
  accessibilityLabel,
}: Props) {
  const { colors } = useAppTheme();
  const isDisabled = disabled || loading;

  const backgroundColor =
    variant === "primary"
      ? colors.primary
      : variant === "secondary"
        ? colors.surfaceAlt
        : variant === "danger"
          ? colors.danger
          : "transparent";

  const borderColor =
    variant === "secondary"
      ? colors.border
      : variant === "ghost"
        ? colors.border
        : "transparent";

  const textColor =
    variant === "primary"
      ? colors.onPrimary
      : variant === "danger"
        ? "#FFFFFF"
        : variant === "secondary"
          ? colors.text
          : colors.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        compact ? styles.compact : styles.regular,
        {
          backgroundColor,
          borderColor,
          borderWidth: variant === "secondary" || variant === "ghost" ? 1 : 0,
          opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
          transform: [{ scale: pressed && !isDisabled ? 0.985 : 1 }],
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : icon ? (
        <Ionicons name={icon} size={compact ? 16 : 18} color={textColor} />
      ) : null}
      <Text
        style={[
          styles.label,
          compact ? styles.compactLabel : null,
          { color: textColor },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 14,
  },
  regular: {
    minHeight: 46,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  compact: {
    minHeight: 38,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 11,
  },
  label: {
    fontSize: 14,
    fontWeight: "800",
  },
  compactLabel: {
    fontSize: 12,
  },
});
