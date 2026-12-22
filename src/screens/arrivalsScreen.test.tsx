import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";

import { ArrivalsScreen, type ArrivalsStation } from "@/screens/ArrivalsScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

const stations: ArrivalsStation[] = [
  {
    stationId: "MCAR",
    name: "MacArthur",
    distance: "0.3 mi away",
    arrivals: [
      { line: "red", label: "Richmond · 4 min" },
      { line: "orange", label: "Berryessa · 7 min" },
      { line: "yellow", label: "Antioch · 9 min" },
    ],
  },
  {
    stationId: "19TH",
    name: "19th St Oakland",
    distance: "1.1 mi away",
    arrivals: [{ line: "yellow", label: "SFO · 12 min" }],
  },
  {
    stationId: "WOAK",
    name: "West Oakland",
    distance: "2.1 mi away",
    arrivals: [{ line: "red", label: "Richmond · 11 min" }],
  },
];

describe("Arrivals screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("lists nearby stations, filters them, and reports presses", async () => {
    const onAgencyPress = jest.fn();
    const onStationPress = jest.fn();
    const { getByLabelText, getByTestId, getByText, queryByText } = await render(
      <ThemeProvider>
        <ArrivalsScreen
          agencyName="BART"
          stations={stations}
          onAgencyPress={onAgencyPress}
          onStationPress={onStationPress}
        />
      </ThemeProvider>,
    );

    expect(getByText("Arrivals")).toBeTruthy();
    expect(getByText("Find your next train in the Bay Area.")).toBeTruthy();
    expect(getByText("Nearby stations")).toBeTruthy();
    expect(getByText("Live now")).toBeTruthy();
    expect(getByText("Live estimates refresh every 30 seconds.")).toBeTruthy();
    expect(getByText("Richmond · 4 min")).toBeTruthy();
    expect(getByTestId("arrivals-motif")).toBeTruthy();

    await fireEvent.press(getByText("BART"));
    expect(onAgencyPress).toHaveBeenCalledTimes(1);

    await fireEvent.press(getByText("MacArthur"));
    expect(onStationPress).toHaveBeenCalledWith("MCAR");

    await fireEvent.changeText(getByLabelText("Search BART stations"), "west");
    expect(getByText("West Oakland")).toBeTruthy();
    expect(queryByText("MacArthur")).toBeNull();
  });

  test("keeps the same stations in dark mode", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText } = await render(
      <ThemeProvider>
        <ArrivalsScreen
          agencyName="BART"
          stations={stations}
          onAgencyPress={() => undefined}
          onStationPress={() => undefined}
        />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(getByText("Arrivals").props.style).toEqual(
        expect.objectContaining({ color: dark.text }),
      );
    });
    expect(getByText("19th St Oakland")).toBeTruthy();
    expect(getByText("SFO · 12 min")).toBeTruthy();
    expect(getByText("Live now").props.style).toEqual(
      expect.objectContaining({ color: dark.accentText }),
    );
  });

  test("shows a loading skeleton instead of fixture estimates", async () => {
    const { getByRole, getByText, queryByText } = await render(
      <ThemeProvider>
        <ArrivalsScreen
          agencyName="BART"
          stations={stations}
          feed={{ status: "loading" }}
          onAgencyPress={() => undefined}
          onStationPress={() => undefined}
        />
      </ThemeProvider>,
    );

    expect(getByRole("progressbar", { name: "Loading arrivals" })).toBeTruthy();
    expect(getByText("Getting arrivals…")).toBeTruthy();
    expect(queryByText("MacArthur")).toBeNull();
    expect(queryByText("Live estimates refresh every 30 seconds.")).toBeNull();
  });

  test("offers a retry instead of presenting offline estimates as live", async () => {
    const onRetry = jest.fn();
    const { getByRole, getByText, queryByText } = await render(
      <ThemeProvider>
        <ArrivalsScreen
          agencyName="BART"
          stations={stations}
          feed={{ status: "offline", onRetry }}
          onAgencyPress={() => undefined}
          onStationPress={() => undefined}
        />
      </ThemeProvider>,
    );

    expect(getByText("You’re offline")).toBeTruthy();
    expect(queryByText("Live now")).toBeNull();
    expect(queryByText("Richmond · 4 min")).toBeNull();
    await fireEvent.press(getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  test("keeps station search and navigation available with clearly labeled cached times", async () => {
    const onStationPress = jest.fn();
    const { getByLabelText, getByText, queryByText } = await render(
      <ThemeProvider>
        <ArrivalsScreen
          agencyName="BART"
          stations={stations}
          feed={{ status: "underground", stationName: "MacArthur", updatedMinutesAgo: 2 }}
          onAgencyPress={() => undefined}
          onStationPress={onStationPress}
        />
      </ThemeProvider>,
    );

    expect(getByText("No signal underground")).toBeTruthy();
    expect(getByText("Last updated")).toBeTruthy();
    expect(getByText("Richmond · 4 min")).toBeTruthy();
    expect(getByText("Cached arrivals · updated 2 min ago")).toBeTruthy();
    expect(queryByText("Live now")).toBeNull();
    expect(queryByText("Live estimates refresh every 30 seconds.")).toBeNull();

    await fireEvent.changeText(getByLabelText("Search BART stations"), "19th");
    expect(queryByText("Richmond · 4 min")).toBeNull();
    await fireEvent.press(getByText("19th St Oakland"));
    expect(onStationPress).toHaveBeenCalledWith("19TH");
  });
});
