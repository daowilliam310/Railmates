import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";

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
    trainId: "bart-red-richmond",
    line: "red",
    label: "Red Line to Richmond",
    initials: "JL",
    x: 207,
    y: 271,
  },
  {
    trainId: "bart-blue-dublin",
    line: "blue",
    label: "Blue Line to Dublin/Pleasanton",
    initials: null,
    x: 325,
    y: 353,
  },
];

describe("Map screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("shows the network, a shared ride, and reports presses", async () => {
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

    await fireEvent.press(getByLabelText("Red Line to Richmond, JL"));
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
});
