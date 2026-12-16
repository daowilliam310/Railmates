import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useColorScheme } from "react-native";

import { dark, light, type ThemeMode, type ThemeTokens } from "@/theme/theme";
import {
  parseThemePreference,
  resolveThemeMode,
  THEME_PREFERENCE_KEY,
  type ThemePreference,
} from "@/theme/themePreference";

type ThemeContextValue = {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  mode: ThemeMode;
  theme: ThemeTokens;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>("system");

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(THEME_PREFERENCE_KEY)
      .then((value) => {
        if (!cancelled) {
          setPreferenceState(parseThemePreference(value));
        }
      })
      .catch(() => {
        // Keep following the system scheme when storage cannot be read.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    AsyncStorage.setItem(THEME_PREFERENCE_KEY, next).catch(() => {
      // The chosen override still applies until the app restarts.
    });
  }, []);

  const mode = resolveThemeMode(preference, systemScheme);
  const theme = mode === "dark" ? dark : light;
  const value = useMemo(
    () => ({ preference, setPreference, mode, theme }),
    [preference, setPreference, mode, theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return value;
}

export type { ThemePreference };
