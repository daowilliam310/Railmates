import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render } from "@testing-library/react-native";
import { Text } from "react-native";

import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider, useTheme } from "@/theme/useTheme";

function PreferenceProbe() {
  const { mode, setPreference } = useTheme();
  return <Text onPress={() => setPreference("dark")}>{mode}</Text>;
}

describe("ThemeProvider", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("saves a dark override and applies it", async () => {
    const { getByText, findByText } = await render(
      <ThemeProvider>
        <PreferenceProbe />
      </ThemeProvider>,
    );

    expect(getByText("light")).toBeTruthy();
    fireEvent.press(getByText("light"));

    expect(await findByText("dark")).toBeTruthy();
    expect(await AsyncStorage.getItem(THEME_PREFERENCE_KEY)).toBe("dark");
  });

  test("restores a stored override", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");

    const { findByText } = await render(
      <ThemeProvider>
        <PreferenceProbe />
      </ThemeProvider>,
    );

    expect(await findByText("dark")).toBeTruthy();
  });
});
