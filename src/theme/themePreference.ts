import type { ColorSchemeName } from "react-native";

import type { ThemeMode } from "@/theme/theme";

export const THEME_PREFERENCE_KEY = "railmates.themePreference";

export type ThemePreference = "system" | "light" | "dark";

export function parseThemePreference(value: string | null): ThemePreference {
  if (value === "light" || value === "dark" || value === "system") {
    return value;
  }
  return "system";
}

export function resolveThemeMode(
  preference: ThemePreference,
  systemScheme: ColorSchemeName | null,
): ThemeMode {
  if (preference === "light" || preference === "dark") {
    return preference;
  }
  return systemScheme === "dark" ? "dark" : "light";
}
