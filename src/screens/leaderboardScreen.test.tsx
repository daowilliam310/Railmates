import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";

import { leaderboardView } from "@/data/mock/selectors";
import { LeaderboardScreen } from "@/screens/LeaderboardScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

describe("Leaderboard screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("keeps the other control when the metric or period changes", async () => {
    const onAgencyPress = jest.fn();
    const { getAllByText, getByText } = await render(
      <ThemeProvider>
        <LeaderboardScreen
          agencyName="BART"
          viewFor={leaderboardView}
          onAgencyPress={onAgencyPress}
        />
      </ThemeProvider>,
    );

    expect(getByText("Friends ranked by unique BART stations visited.")).toBeTruthy();
    expect(getByText("23 of 50 stations")).toBeTruthy();
    expect(getByText("31 stations")).toBeTruthy();
    expect(getByText("Alex Morgan (you)")).toBeTruthy();
    expect(getByText("Bay Explorer")).toBeTruthy();

    await fireEvent.press(getByText("Distance"));
    expect(getByText("Friends ranked by miles traveled on BART.")).toBeTruthy();
    expect(getAllByText("116 mi")).toHaveLength(2);
    expect(getByText("212 mi")).toBeTruthy();

    await fireEvent.press(getByText("All-time"));
    expect(getAllByText("860 mi")).toHaveLength(2);
    expect(getByText("1,540 mi")).toBeTruthy();
    expect(getByText("Your total across all rides.")).toBeTruthy();

    await fireEvent.press(getByText("Ride time"));
    expect(getByText("Friends ranked by time spent aboard BART trains.")).toBeTruthy();
    expect(getAllByText("45h 40m")).toHaveLength(2);
    expect(getByText("71h 20m")).toBeTruthy();

    await fireEvent.press(getByText("BART"));
    expect(onAgencyPress).toHaveBeenCalledTimes(1);
  });

  test("uses muted description copy in dark mode", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText } = await render(
      <ThemeProvider>
        <LeaderboardScreen
          agencyName="BART"
          viewFor={leaderboardView}
          onAgencyPress={() => undefined}
        />
      </ThemeProvider>,
    );

    await waitFor(() => {
      const description = getByText("Friends ranked by unique BART stations visited.");
      const style = Array.isArray(description.props.style)
        ? description.props.style
        : [description.props.style];
      expect(style).toEqual(
        expect.arrayContaining([expect.objectContaining({ color: dark.textMuted })]),
      );
    });
  });
});
