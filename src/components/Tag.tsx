import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "../theme/ThemeProvider";

export function Tag({ label }: { label: string }) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.tag, { backgroundColor: colors.surfaceAlt }]}>
      <Text style={[styles.text, { color: colors.primary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 30 },
  text: { fontSize: 12, fontWeight: "700" },
});
