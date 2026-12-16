import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render } from "@testing-library/react-native";
import { type ReactElement } from "react";

import { ArrivalRow } from "@/components/ArrivalRow";
import { Banner } from "@/components/Banner";
import { BottomSheet } from "@/components/BottomSheet";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { CountBadge } from "@/components/CountBadge";
import { FriendPin } from "@/components/FriendPin";
import { FriendRow } from "@/components/FriendRow";
import { Input } from "@/components/Input";
import { LeaderboardRow } from "@/components/LeaderboardRow";
import { LineChip } from "@/components/LineChip";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StationCard } from "@/components/StationCard";
import { StationDot } from "@/components/StationDot";
import { TabBar } from "@/components/TabBar";
import { Toggle } from "@/components/Toggle";
import { ThemeProvider } from "@/theme/useTheme";

function renderWithTheme(ui: ReactElement) {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
}

describe("component library", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("renders Button and calls onPress", async () => {
    const onPress = jest.fn();
    const { getByText } = await renderWithTheme(<Button label="Continue" onPress={onPress} />);

    fireEvent.press(getByText("Continue"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test("renders a disabled Button", async () => {
    const onPress = jest.fn();
    const { getByRole } = await renderWithTheme(
      <Button label="Continue" state="disabled" onPress={onPress} />,
    );

    const button = getByRole("button");
    expect(button.props.accessibilityState).toEqual({ disabled: true });
    fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  test("renders LineChip", async () => {
    const { getByText } = await renderWithTheme(
      <LineChip line="red" label="Destination · 4 min" />,
    );
    expect(getByText("Destination · 4 min")).toBeTruthy();
  });

  test("renders Card", async () => {
    const { getByText } = await renderWithTheme(
      <Card>
        <Button label="Inside" state="disabled" />
      </Card>,
    );
    expect(getByText("Inside")).toBeTruthy();
  });

  test("renders StationCard", async () => {
    const { getByText } = await renderWithTheme(
      <StationCard
        name="MacArthur"
        distance="0.3 mi away"
        arrivals={[{ line: "red", label: "Richmond · 4 min" }]}
      />,
    );
    expect(getByText("MacArthur")).toBeTruthy();
    expect(getByText("0.3 mi away")).toBeTruthy();
    expect(getByText("Richmond · 4 min")).toBeTruthy();
  });

  test("renders ArrivalRow", async () => {
    const { getByText } = await renderWithTheme(
      <ArrivalRow line="red" destination="Richmond" eta="4 min" />,
    );
    expect(getByText("Richmond")).toBeTruthy();
    expect(getByText("4 min")).toBeTruthy();
  });

  test("renders FriendRow", async () => {
    const { getByText } = await renderWithTheme(
      <FriendRow initials="JL" name="Jamie Lee" status="Red Line · next stop MacArthur" />,
    );
    expect(getByText("Jamie Lee")).toBeTruthy();
    expect(getByText("Red Line · next stop MacArthur")).toBeTruthy();
  });

  test("renders LeaderboardRow", async () => {
    const { getByText } = await renderWithTheme(
      <LeaderboardRow rank="01" initials="JL" name="Jamie Lee" value="31 stops" />,
    );
    expect(getByText("01")).toBeTruthy();
    expect(getByText("31 stops")).toBeTruthy();
  });

  test("renders BottomSheet", async () => {
    const onClose = jest.fn();
    const { getByText, getByLabelText } = await renderWithTheme(
      <BottomSheet
        title="Red Line to Richmond"
        riderStatus="Jamie Lee is riding this train"
        stops={[{ name: "MacArthur", eta: "2 min" }]}
        onClose={onClose}
      />,
    );
    expect(getByText("Red Line to Richmond")).toBeTruthy();
    expect(getByText("2 min")).toBeTruthy();
    fireEvent.press(getByLabelText("Close"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("renders Toggle and reports the next value", async () => {
    const onValueChange = jest.fn();
    const { getByLabelText } = await renderWithTheme(
      <Toggle value={false} onValueChange={onValueChange} accessibilityLabel="Share ride status" />,
    );
    fireEvent.press(getByLabelText("Share ride status"));
    expect(onValueChange).toHaveBeenCalledWith(true);
  });

  test("renders Banner states", async () => {
    const { getByText } = await renderWithTheme(
      <Banner
        state="underground"
        title="Service update"
        message="Showing the last known BART status."
      />,
    );
    expect(getByText("Showing the last known BART status.")).toBeTruthy();
  });

  test("renders TabBar and changes the active tab", async () => {
    const onChange = jest.fn();
    const { getByText } = await renderWithTheme(<TabBar active="arrivals" onChange={onChange} />);
    fireEvent.press(getByText("Map"));
    expect(onChange).toHaveBeenCalledWith("map");
  });

  test("renders FriendPin", async () => {
    const { getByTestId } = await renderWithTheme(<FriendPin />);
    expect(getByTestId("friend-pin")).toBeTruthy();
  });

  test("renders CountBadge", async () => {
    const { getByText } = await renderWithTheme(<CountBadge count="2" />);
    expect(getByText("2")).toBeTruthy();
  });

  test("renders StationDot", async () => {
    const { getByTestId } = await renderWithTheme(<StationDot />);
    expect(getByTestId("station-dot")).toBeTruthy();
  });

  test("renders Input", async () => {
    const onChangeText = jest.fn();
    const { getByLabelText } = await renderWithTheme(
      <Input
        value=""
        onChangeText={onChangeText}
        placeholder="you@example.com"
        accessibilityLabel="Email"
      />,
    );
    fireEvent.changeText(getByLabelText("Email"), "a@b.com");
    expect(onChangeText).toHaveBeenCalledWith("a@b.com");
  });

  test("renders ScreenHeader", async () => {
    const onBack = jest.fn();
    const { getByText, getByLabelText } = await renderWithTheme(
      <ScreenHeader title="Station details" onBack={onBack} />,
    );
    expect(getByText("Station details")).toBeTruthy();
    fireEvent.press(getByLabelText("Back"));
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
