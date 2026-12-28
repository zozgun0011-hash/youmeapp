export const palette = {
  dark: {
    background: "#080D0A",
    surface: "#111915",
    surfaceAlt: "#17221B",
    border: "#26352B",
    text: "#F4F7F4",
    muted: "#9AA79D",
    primary: "#22C55E",
    primaryDark: "#15803D",
    onPrimary: "#04140A",
    tabBar: "#0D1510",
    input: "#101A14",
    danger: "#EF4444",
    like: "#E85D75",
    anonymous: "#6B4C83",
  },
  light: {
    background: "#F5F8F5",
    surface: "#FFFFFF",
    surfaceAlt: "#EAF1EB",
    border: "#DCE6DE",
    text: "#152019",
    muted: "#64736A",
    primary: "#168A45",
    primaryDark: "#116B36",
    onPrimary: "#FFFFFF",
    tabBar: "#FFFFFF",
    input: "#EEF3EF",
    danger: "#DC2626",
    like: "#D94662",
    anonymous: "#6B4C83",
  },
} as const;

export type ThemeColors = {
  readonly [K in keyof typeof palette.dark]: string;
};
export type ThemeMode = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";
