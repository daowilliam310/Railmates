import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";

import { StationDetailScreen, type StationDirectionGroup } from "@/screens/StationDetailScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

const groups: StationDirectionGroup[] = [
  {
    direction: "northbound",
    platform: "Platform 1",
    departures: [
      { line: "red", destination: "Richmond", eta: "4 min" },
      { line: "yellow", destination: "Antioch", eta: "9 min" },
      { line: "red", destination: "Richmond", eta: "19 min" },
    ],
  },
  {
    direction: "southbound",
    platform: "Platform 2",
    departures: [
      { line: "orange", destination: "Berryessa", eta: "7 min" },
      { line: "yellow", destination: "SFO Airport", eta: "12 min" },
      { line: "red", destination: "Millbrae", eta: "18 min" },
    ],
  },
];

describe("Station detail screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("shows the station, both directions, and reports navigation", async () => {
    const onBack = jest.fn();
    const onMapPress = jest.fn();
    const { getAllByText, getByLabelText, getByText } = await render(
      <ThemeProvider>
        <StationDetailScreen
          areaLabel="BART in Oakland"
          name="MacArthur"
          distance="0.3 mi away · 555 40th Street"
          alert={{
            title: "Red Line · minor delays",
            message: "Allow up to 10 extra minutes for Richmond-bound trains.",
          }}
          groups={groups}
          onBack={onBack}
          onMapPress={onMapPress}
        />
      </ThemeProvider>,
    );

    expect(getByText("Station details")).toBeTruthy();
    expect(getByText("BART in Oakland")).toBeTruthy();
    expect(getByText("MacArthur")).toBeTruthy();
    expect(getByText("0.3 mi away · 555 40th Street")).toBeTruthy();
    expect(getByText("Red Line · minor delays")).toBeTruthy();
    expect(getByText("Northbound")).toBeTruthy();
    expect(getByText("Platform 1")).toBeTruthy();
    expect(getByText("Southbound")).toBeTruthy();
    expect(getByText("Platform 2")).toBeTruthy();
    expect(getByText("19 min")).toBeTruthy();
    expect(getByText("Millbrae")).toBeTruthy();
    expect(getAllByText("Richmond")).toHaveLength(2);

    await fireEvent.press(getByLabelText("Back"));
    expect(onBack).toHaveBeenCalledTimes(1);

    await fireEvent.press(getByText("View live map"));
    expect(onMapPress).toHaveBeenCalledTimes(1);

    await fireEvent.press(getByLabelText("Favorite"));
    expect(getByLabelText("Remove favorite")).toBeTruthy();
    await fireEvent.press(getByLabelText("Remove favorite"));
    expect(getByLabelText("Favorite")).toBeTruthy();
  });

  test("uses the dark title and accent eyebrow", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText } = await render(
      <ThemeProvider>
        <StationDetailScreen
          areaLabel="BART in Oakland"
          name="MacArthur"
          distance="0.3 mi away · 555 40th Street"
          alert={null}
          groups={groups}
          onBack={() => undefined}
          onMapPress={() => undefined}
        />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(getByText("Station details").props.style).toEqual(
        expect.arrayContaining([expect.objectContaining({ color: dark.textMuted })]),
      );
    });
    expect(getByText("BART in Oakland").props.style).toEqual(
      expect.objectContaining({ color: dark.accentText }),
    );
    expect(getByText("Platform 2").props.style).toEqual(
      expect.objectContaining({ color: dark.accentText }),
    );
  });
});
