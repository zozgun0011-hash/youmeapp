import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppStateProvider } from "../state/AppStateProvider";
import { ThemeProvider, useAppTheme } from "../theme/ThemeProvider";

function RootNavigator() {
  const { colors, resolvedTheme } = useAppTheme();

  return (
    <>
      <StatusBar style={resolvedTheme === "dark" ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="chat/[id]" />
        <Stack.Screen name="chat/new" />
        <Stack.Screen name="social/[id]" />
        <Stack.Screen name="social/create" />
        <Stack.Screen name="market/[id]" />
        <Stack.Screen name="market/create" />
        <Stack.Screen name="market/cart" />
        <Stack.Screen name="jobs/[id]" />
        <Stack.Screen name="jobs/create" />
        <Stack.Screen name="profile/edit" />
        <Stack.Screen name="profile/account" />
        <Stack.Screen name="profile/privacy" />
        <Stack.Screen name="profile/notifications" />
        <Stack.Screen name="profile/theme" />
        <Stack.Screen name="profile/security" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppStateProvider>
          <RootNavigator />
        </AppStateProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
