import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";
import { StyleSheet, type TextStyle } from "react-native";

import { agencies, bartAgency } from "@/data/mock/agencies";
import { TransitAgenciesScreen } from "@/screens/TransitAgenciesScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

const futureAgencies = agencies.filter((agency) => !agency.enabled);

function renderScreen(onBack = jest.fn()) {
  return render(
    <ThemeProvider>
      <TransitAgenciesScreen
        currentAgency={bartAgency}
        futureAgencies={futureAgencies}
        onBack={onBack}
      />
    </ThemeProvider>,
  );
}

describe("Transit agencies screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("lists BART as current and future networks as informational", async () => {
    const onBack = jest.fn();
    const { getByText, getAllByText, getAllByRole, getByRole } = await renderScreen(onBack);

    expect(getByText("Your current network")).toBeTruthy();
    expect(getByText("BART")).toBeTruthy();
    expect(getByText("San Francisco Bay Area · 50 stations")).toBeTruthy();
    for (const [name, region] of [
      ["MBTA", "Boston"],
      ["NYC MTA", "New York City"],
      ["Seattle", "Puget Sound"],
      ["Tokyo", "Greater Tokyo"],
    ]) {
      expect(getByText(name)).toBeTruthy();
      expect(getByText(region)).toBeTruthy();
    }
    expect(getAllByText("Not yet available")).toHaveLength(4);
    expect(getAllByRole("button")).toHaveLength(1);

    await fireEvent.press(getByRole("button", { name: "Back" }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  test("uses readable dark colors for the current network and availability", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText, getAllByText } = await renderScreen();

    await waitFor(() => {
      const current = getByText("Your current network");
      expect(StyleSheet.flatten<TextStyle>(current.props.style)?.color).toBe(dark.accentText);
      for (const label of getAllByText("Not yet available")) {
        expect(StyleSheet.flatten<TextStyle>(label.props.style)?.color).toBe(dark.textMuted);
      }
    });
  });
});
