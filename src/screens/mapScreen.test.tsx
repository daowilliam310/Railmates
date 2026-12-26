import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";
import { Animated, StyleSheet, type ViewStyle } from "react-native";

import { mapFrame, mapTrains } from "@/data/mock/map";
import { MapScreen, type MapStationMarker, type MapTrainMarker } from "@/screens/MapScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

const stations: MapStationMarker[] = [
  { stationId: "MCAR", name: "MacArthur", x: 259, y: 250, labelX: 276, labelY: 247 },
  { stationId: "EMBR", name: "Embarcadero", x: 112, y: 381, labelX: 128, labelY: 392 },
];

const trains: MapTrainMarker[] = [
  {
    ...mapTrains[0],
    line: "red",
    label: "Red Line to Richmond",
    initials: "JL",
  },
  {
    ...mapTrains[1],
    line: "blue",
    label: "Blue Line to Dublin/Pleasanton",
    initials: null,
  },
];

describe("Map screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("shows the network and keeps the shared train pressable after it moves", async () => {
    const onAgencyPress = jest.fn();
    const onTrainPress = jest.fn();
    const onRecenter = jest.fn();
    const { getByLabelText, getByTestId, getByText } = await render(
      <ThemeProvider>
        <MapScreen
          agencyName="BART"
          places={[{ name: "Oakland", x: 284, y: 285 }]}
          stations={stations}
          trains={trains}
          trainProgress={new Animated.Value(1)}
          sheet={null}
          onAgencyPress={onAgencyPress}
          onTrainPress={onTrainPress}
          onRecenter={onRecenter}
          onCloseSheet={() => undefined}
        />
      </ThemeProvider>,
    );

    expect(getByText("Live map")).toBeTruthy();
    expect(getByText("See trains and friends across the network.")).toBeTruthy();
    expect(getByText("Live trains")).toBeTruthy();
    expect(getByText("Tap a train for stops and ETA")).toBeTruthy();
    expect(getByText("Oakland")).toBeTruthy();
    expect(getByText("MacArthur")).toBeTruthy();
    expect(getByText("Embarcadero")).toBeTruthy();
    expect(getByText("JL")).toBeTruthy();
    expect(getByTestId("map-motif")).toBeTruthy();

    await fireEvent.press(getByText("BART"));
    expect(onAgencyPress).toHaveBeenCalledTimes(1);

    const trainButton = getByLabelText("Red Line to Richmond, JL");
    const position = StyleSheet.flatten<ViewStyle>(trainButton.props.style);
    const target = mapTrains[0].motionTarget;
    expect(Number.parseFloat(String(position?.left))).toBeCloseTo(
      (target.x / mapFrame.width) * 100,
    );
    expect(Number.parseFloat(String(position?.top))).toBeCloseTo(
      (target.y / mapFrame.height) * 100,
    );
    await fireEvent.press(trainButton);
    expect(onTrainPress).toHaveBeenCalledWith("bart-red-richmond");

    await fireEvent.press(getByLabelText("Recenter map"));
    expect(onRecenter).toHaveBeenCalledTimes(1);
  });

  test("shows the selected train sheet and closes it", async () => {
    const onCloseSheet = jest.fn();
    const onRiderPress = jest.fn();
    const { getByLabelText, getByText } = await render(
      <ThemeProvider>
        <MapScreen
          agencyName="BART"
          places={[]}
          stations={stations}
          trains={trains}
          sheet={{
            title: "Red Line to Richmond",
            riderStatus: "Jamie Lee is riding this train",
            stops: [
              { name: "MacArthur", eta: "2 min" },
              { name: "Ashby", eta: "6 min" },
            ],
          }}
          onAgencyPress={() => undefined}
          onTrainPress={() => undefined}
          onRecenter={() => undefined}
          onCloseSheet={onCloseSheet}
          onRiderPress={onRiderPress}
        />
      </ThemeProvider>,
    );

    expect(getByText("Jamie Lee is riding this train")).toBeTruthy();
    expect(getByText("2 min")).toBeTruthy();
    await fireEvent.press(getByText("Jamie Lee is riding this train"));
    expect(onRiderPress).toHaveBeenCalledTimes(1);
    await fireEvent.press(getByLabelText("Close"));
    expect(onCloseSheet).toHaveBeenCalledTimes(1);
  });

  test("uses muted copy in dark mode", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText } = await render(
      <ThemeProvider>
        <MapScreen
          agencyName="BART"
          places={[{ name: "Oakland", x: 10, y: 10 }]}
          stations={stations}
          trains={trains}
          sheet={null}
          onAgencyPress={() => undefined}
          onTrainPress={() => undefined}
          onRecenter={() => undefined}
          onCloseSheet={() => undefined}
        />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(getByText("Live map").props.style).toEqual(
        expect.objectContaining({ color: dark.text }),
      );
    });
    expect(getByText("See trains and friends across the network.").props.style).toEqual(
      expect.objectContaining({ color: dark.textMuted }),
    );
    expect(getByText("Oakland").props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ color: dark.textMuted })]),
    );
  });

  test.each(["loading", "offline"] as const)(
    "keeps the basemap but hides train controls while %s",
    async (status) => {
      const onRetry = jest.fn();
      const { getByRole, getByText, queryByLabelText, queryByText } = await render(
        <ThemeProvider>
          <MapScreen
            agencyName="BART"
            places={[]}
            stations={stations}
            trains={trains}
            feed={status === "offline" ? { status, onRetry } : { status }}
            sheet={{
              title: "Red Line to Richmond",
              riderStatus: "Jamie Lee is riding this train",
              stops: [{ name: "MacArthur", eta: "2 min" }],
            }}
            onAgencyPress={() => undefined}
            onTrainPress={() => undefined}
            onRecenter={() => undefined}
            onCloseSheet={() => undefined}
          />
        </ThemeProvider>,
      );

      expect(getByText("MacArthur")).toBeTruthy();
      expect(queryByText("Live trains")).toBeNull();
      expect(queryByLabelText("Red Line to Richmond, JL")).toBeNull();
      expect(queryByLabelText("Recenter map")).toBeNull();
      expect(queryByText("Jamie Lee is riding this train")).toBeNull();

      if (status === "offline") {
        expect(getByText("You’re offline")).toBeTruthy();
        await fireEvent.press(getByRole("button", { name: "Try again" }));
        expect(onRetry).toHaveBeenCalledTimes(1);
      } else {
        expect(getByRole("progressbar", { name: "Loading map" })).toBeTruthy();
      }
    },
  );

  test("shows the last known position without live trains or an open train sheet underground", async () => {
    const { getByText, getByLabelText, queryByText, queryByLabelText } = await render(
      <ThemeProvider>
        <MapScreen
          agencyName="BART"
          places={[]}
          stations={stations}
          trains={trains}
          feed={{ status: "underground", stationName: "MacArthur", updatedMinutesAgo: 2 }}
          sheet={{
            title: "Red Line to Richmond",
            riderStatus: "Jamie Lee is riding this train",
            stops: [{ name: "MacArthur", eta: "2 min" }],
          }}
          onAgencyPress={() => undefined}
          onTrainPress={() => undefined}
          onRecenter={() => undefined}
          onCloseSheet={() => undefined}
        />
      </ThemeProvider>,
    );

    expect(getByText("MacArthur")).toBeTruthy();
    expect(getByText("Last known")).toBeTruthy();
    expect(
      getByText("Showing last known position near MacArthur. Train markers aren’t updating."),
    ).toBeTruthy();
    expect(getByLabelText("Recenter map")).toBeTruthy();
    expect(queryByText("Live trains")).toBeNull();
    expect(queryByLabelText("Red Line to Richmond, JL")).toBeNull();
    expect(queryByText("Jamie Lee is riding this train")).toBeNull();
  });

  test.each(["preview", "no train data"])(
    "keeps station labels and offers recenter in the empty map (%s)",
    async (source) => {
      const onRecenter = jest.fn();
      const { getByRole, getByText, queryByLabelText, queryByText } = await render(
        <ThemeProvider>
          <MapScreen
            agencyName="BART"
            places={[]}
            stations={stations}
            trains={source === "preview" ? trains : []}
            feed={source === "preview" ? { status: "empty" } : { status: "live" }}
            sheet={{
              title: "Red Line to Richmond",
              riderStatus: "Jamie Lee is riding this train",
              stops: [{ name: "MacArthur", eta: "2 min" }],
            }}
            onAgencyPress={() => undefined}
            onTrainPress={() => undefined}
            onRecenter={onRecenter}
            onCloseSheet={() => undefined}
          />
        </ThemeProvider>,
      );

      expect(getByText("MacArthur")).toBeTruthy();
      expect(getByRole("header", { name: "No trains in this area" })).toBeTruthy();
      expect(queryByText("Live trains")).toBeNull();
      expect(queryByText("Tap a train for stops and ETA")).toBeNull();
      expect(queryByLabelText("Red Line to Richmond, JL")).toBeNull();
      expect(queryByText("Jamie Lee is riding this train")).toBeNull();
      await fireEvent.press(getByRole("button", { name: "Recenter map" }));
      expect(onRecenter).toHaveBeenCalledTimes(1);
    },
  );

  test("keeps live trains and friend markers usable when sharing is off", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const onSharingSettings = jest.fn();
    const onTrainPress = jest.fn();
    const { getByLabelText, getByRole, getByText } = await render(
      <ThemeProvider>
        <MapScreen
          agencyName="BART"
          places={[]}
          stations={stations}
          trains={trains}
          sheet={null}
          onSharingSettings={onSharingSettings}
          onAgencyPress={() => undefined}
          onTrainPress={onTrainPress}
          onRecenter={() => undefined}
          onCloseSheet={() => undefined}
        />
      </ThemeProvider>,
    );

    expect(getByRole("header", { name: "Ride sharing is off" })).toBeTruthy();
    expect(getByLabelText("Recenter map")).toBeTruthy();
    const detail = "You can still see live trains. Your ride status isn’t visible to friends.";
    await waitFor(() => {
      expect(getByText(detail).props.style).toEqual(
        expect.arrayContaining([expect.objectContaining({ color: dark.textMuted })]),
      );
    });

    await fireEvent.press(getByLabelText("Red Line to Richmond, JL"));
    expect(onTrainPress).toHaveBeenCalledWith("bart-red-richmond");
    await fireEvent.press(getByRole("button", { name: "Sharing settings" }));
    expect(onSharingSettings).toHaveBeenCalledTimes(1);
  });
});
