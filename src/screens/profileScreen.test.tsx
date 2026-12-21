import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";

import { profileAgencyDetail, profileBadges, profileStats } from "@/data/mock/profile";
import { ProfileScreen } from "@/screens/ProfileScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

describe("Profile screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("shows stats and opens settings", async () => {
    const onRideSharing = jest.fn();
    const onAgencyPress = jest.fn();
    const onSignOut = jest.fn();
    const { getByLabelText, getByTestId, getByText } = await render(
      <ThemeProvider>
        <ProfileScreen
          name="Alex Morgan"
          initials="AM"
          handle="@alexrides · BART rider"
          stats={[...profileStats]}
          badges={[...profileBadges]}
          agencyDetail={profileAgencyDetail}
          onRideSharing={onRideSharing}
          onAgencyPress={onAgencyPress}
          onSignOut={onSignOut}
        />
      </ThemeProvider>,
    );

    expect(getByText("Your rail stats, badges, and settings.")).toBeTruthy();
    expect(getByText("23")).toBeTruthy();
    expect(getByText("46")).toBeTruthy();
    expect(getByText("Bay Explorer")).toBeTruthy();
    expect(getByText("Visited 20 unique BART stations")).toBeTruthy();
    expect(getByTestId("profile-motif")).toBeTruthy();

    await fireEvent.press(getByLabelText("Ride sharing"));
    expect(onRideSharing).toHaveBeenCalledTimes(1);
    await fireEvent.press(getByLabelText("Transit agency"));
    expect(onAgencyPress).toHaveBeenCalledTimes(1);
    await fireEvent.press(getByText("Sign out"));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });

  test("uses muted detail copy in dark mode", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText } = await render(
      <ThemeProvider>
        <ProfileScreen
          name="Alex Morgan"
          initials="AM"
          handle="@alexrides · BART rider"
          stats={[...profileStats]}
          badges={[...profileBadges]}
          agencyDetail={profileAgencyDetail}
          onRideSharing={() => undefined}
          onAgencyPress={() => undefined}
          onSignOut={() => undefined}
        />
      </ThemeProvider>,
    );

    await waitFor(() => {
      const handle = getByText("@alexrides · BART rider");
      const style = Array.isArray(handle.props.style) ? handle.props.style : [handle.props.style];
      expect(style).toEqual(
        expect.arrayContaining([expect.objectContaining({ color: dark.textMuted })]),
      );
    });
  });
});
