import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";
import { type PropsWithChildren } from "react";

import { RideSharingProvider } from "@/features/ride/RideSharingProvider";
import { RideSharingScreen, type RideAudience } from "@/screens/RideSharingScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

const audience: RideAudience[] = [
  { userId: "user-jamie", name: "Jamie Lee", allowed: true },
  { userId: "user-maya", name: "Maya Chen", allowed: true },
  { userId: "user-jordan", name: "Jordan Patel", allowed: false },
  { userId: "user-noor", name: "Noor Reyes", allowed: false },
];

function Providers({ children }: PropsWithChildren) {
  return (
    <ThemeProvider>
      <RideSharingProvider>{children}</RideSharingProvider>
    </ThemeProvider>
  );
}

describe("Ride sharing screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("pauses sharing and keeps friend permissions", async () => {
    const onBack = jest.fn();
    const settings = <RideSharingScreen audience={audience} onBack={onBack} />;
    const { getByLabelText, getByText, queryByText, rerender } = await render(
      <Providers>{settings}</Providers>,
    );

    expect(getByText("Share the ride, not your location.")).toBeTruthy();
    expect(getByText("Who can see my ride")).toBeTruthy();
    expect(getByLabelText("Jamie Lee").props.accessibilityState).toEqual({ checked: true });
    expect(getByLabelText("Jordan Patel").props.accessibilityState).toEqual({ checked: false });
    expect(getByLabelText("I’m on BART").props.accessibilityState).toEqual({ checked: false });

    await fireEvent.press(getByLabelText("I’m on BART"));
    expect(getByLabelText("I’m on BART").props.accessibilityState).toEqual({ checked: true });

    await fireEvent.press(getByText("Pause sharing"));
    expect(getByText("Ride sharing is paused")).toBeTruthy();
    expect(queryByText("Share the ride, not your location.")).toBeNull();
    expect(getByLabelText("Share my ride status").props.accessibilityState).toEqual({
      checked: false,
    });
    expect(getByLabelText("I’m on BART").props.accessibilityState).toEqual({ checked: false });
    expect(getByLabelText("Jamie Lee").props.accessibilityState).toEqual({ checked: true });

    await fireEvent.press(getByLabelText("Jordan Patel"));
    expect(getByLabelText("Jordan Patel").props.accessibilityState).toEqual({ checked: true });

    await rerender(<Providers />);
    await rerender(<Providers>{settings}</Providers>);
    expect(getByText("Ride sharing is paused")).toBeTruthy();
    expect(getByLabelText("Jordan Patel").props.accessibilityState).toEqual({ checked: true });

    await fireEvent.press(getByText("Resume sharing"));
    expect(getByText("Share the ride, not your location.")).toBeTruthy();
    expect(getByLabelText("Share my ride status").props.accessibilityState).toEqual({
      checked: true,
    });
    expect(getByLabelText("Jordan Patel").props.accessibilityState).toEqual({ checked: true });

    await fireEvent.press(getByLabelText("Back"));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  test("uses muted explanation copy in dark mode", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText } = await render(
      <Providers>
        <RideSharingScreen audience={audience} onBack={() => undefined} />
      </Providers>,
    );

    await waitFor(() => {
      const explanation = getByText(/Exact GPS/);
      const style = Array.isArray(explanation.props.style)
        ? explanation.props.style
        : [explanation.props.style];
      expect(style).toEqual(
        expect.arrayContaining([expect.objectContaining({ color: dark.textMuted })]),
      );
    });
  });
});
