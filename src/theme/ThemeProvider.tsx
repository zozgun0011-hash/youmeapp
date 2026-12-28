import React, { createContext, useContext, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import { ResolvedTheme, ThemeColors, ThemeMode } from "./palette";
import { getThemeColors, resolveThemeMode } from "./themeUtils";

type ThemeContextValue = {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  colors: ThemeColors;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_STORAGE_KEY = "youmeapp_theme_mode";

function readInitialThemeMode(): ThemeMode {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "system" || saved === "light" || saved === "dark") {
        return saved;
      }
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return "system";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(readInitialThemeMode);

  const setMode = (nextMode: ThemeMode) => {
    setModeState(nextMode);
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
      }
    } catch {
      // Ignore storage write errors
    }
  };

  const value = useMemo<ThemeContextValue>(() => {
    const resolvedTheme = resolveThemeMode(mode, systemScheme);

    return {
      mode,
      resolvedTheme,
      colors: getThemeColors(resolvedTheme),
      setMode,
    };
  }, [mode, systemScheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useAppTheme must be used inside ThemeProvider");
  }
  return context;
}
