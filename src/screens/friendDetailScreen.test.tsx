import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";

import { FriendDetailScreen } from "@/screens/FriendDetailScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

describe("Friend detail screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("shows Jamie's train and recent stations", async () => {
    const onBack = jest.fn();
    const onViewTrain = jest.fn();
    const { getByLabelText, getByText, queryByLabelText } = await render(
      <ThemeProvider>
        <FriendDetailScreen
          name="Jamie Lee"
          initials="JL"
          headline="Riding now · Red Line"
          train={{ destination: "Toward Richmond", stopName: "MacArthur", eta: "2 min" }}
          recentStations={["MacArthur", "19th St Oakland", "Embarcadero"]}
          onBack={onBack}
          onViewTrain={onViewTrain}
        />
      </ThemeProvider>,
    );

    expect(getByText("Friend details")).toBeTruthy();
    expect(getByText("Toward Richmond")).toBeTruthy();
    expect(getByText("Next stop · ETA 2 min")).toBeTruthy();
    expect(getByText("Station names only. No routes or exact location.")).toBeTruthy();
    expect(getByText("Embarcadero")).toBeTruthy();
    expect(queryByLabelText("Favorite")).toBeNull();

    await fireEvent.press(getByText("View train on map"));
    expect(onViewTrain).toHaveBeenCalledTimes(1);
    await fireEvent.press(getByLabelText("Back"));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  test("hides the train card when a friend is not riding", async () => {
    const { queryByText } = await render(
      <ThemeProvider>
        <FriendDetailScreen
          name="Jordan Patel"
          initials="JP"
          headline="Not riding"
          train={null}
          recentStations={[]}
          onBack={() => undefined}
        />
      </ThemeProvider>,
    );

    expect(queryByText("Current train")).toBeNull();
    expect(queryByText("View train on map")).toBeNull();
    expect(queryByText("Not riding")).toBeTruthy();
  });

  test("uses the accent headline in dark mode", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText } = await render(
      <ThemeProvider>
        <FriendDetailScreen
          name="Jamie Lee"
          initials="JL"
          headline="Riding now · Red Line"
          train={{ destination: "Toward Richmond", stopName: "MacArthur", eta: "2 min" }}
          recentStations={["MacArthur"]}
          onBack={() => undefined}
          onViewTrain={() => undefined}
        />
      </ThemeProvider>,
    );

    await waitFor(() => {
      const headline = getByText("Riding now · Red Line");
      const style = Array.isArray(headline.props.style)
        ? headline.props.style
        : [headline.props.style];
      expect(style).toEqual(
        expect.arrayContaining([expect.objectContaining({ color: dark.accentText })]),
      );
    });
  });
});
