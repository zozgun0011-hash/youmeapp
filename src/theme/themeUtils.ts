import { palette, ResolvedTheme, ThemeColors, ThemeMode } from "./palette";

export function resolveThemeMode(
  mode: ThemeMode,
  systemScheme: "light" | "dark" | null | undefined
): ResolvedTheme {
  if (mode === "system") {
    return systemScheme === "light" ? "light" : "dark";
  }
  return mode;
}

export function getThemeColors(resolvedTheme: ResolvedTheme): ThemeColors {
  return palette[resolvedTheme];
}
