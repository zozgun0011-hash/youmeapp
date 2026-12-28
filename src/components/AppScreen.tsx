import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { Edge, SafeAreaView } from "react-native-safe-area-context";
import { useAppTheme } from "../theme/ThemeProvider";

type Props = {
  children: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  scroll?: boolean;
  edges?: Edge[];
  header?: React.ReactNode;
  footer?: React.ReactNode;
  keyboardAware?: boolean;
};

export function AppScreen({
  children,
  contentStyle,
  scroll = true,
  edges = ["top", "left", "right"],
  header,
  footer,
  keyboardAware = false,
}: Props) {
  const { colors } = useAppTheme();

  const body = (
    <View style={styles.frame}>
      {header ? <View style={styles.headerWrap}>{header}</View> : null}
      {scroll ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.content, contentStyle]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.fixedBody, contentStyle]}>{children}</View>
      )}
      {footer ? (
        <View
          style={[
            styles.footerWrap,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
            },
          ]}
        >
          {footer}
        </View>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      {keyboardAware ? (
        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {body}
        </KeyboardAvoidingView>
      ) : (
        body
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  keyboard: { flex: 1 },
  frame: {
    flex: 1,
    width: "100%",
    maxWidth: 780,
    alignSelf: "center",
  },
  headerWrap: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 6,
  },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 16,
  },
  fixedBody: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 12,
  },
  footerWrap: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
});
