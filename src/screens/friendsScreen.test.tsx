import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, waitFor } from "@testing-library/react-native";

import {
  FriendsScreen,
  type FriendRequestItem,
  type FriendsListItem,
} from "@/screens/FriendsScreen";
import { dark } from "@/theme/theme";
import { THEME_PREFERENCE_KEY } from "@/theme/themePreference";
import { ThemeProvider } from "@/theme/useTheme";

const friends: FriendsListItem[] = [
  {
    userId: "user-jamie",
    initials: "JL",
    name: "Jamie Lee",
    status: "Red Line · next stop MacArthur",
  },
  { userId: "user-maya", initials: "MC", name: "Maya Chen", status: "At Embarcadero" },
  { userId: "user-jordan", initials: "JP", name: "Jordan Patel", status: "Not riding" },
];

const requests: FriendRequestItem[] = [
  { requestId: "request-avery", name: "Avery Kim", message: "Incoming friend request" },
];

describe("Friends screen", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("lists friends and reports add, accept, and friend presses", async () => {
    const onFriendPress = jest.fn();
    const onAddFriend = jest.fn();
    const onAcceptRequest = jest.fn();
    const { getByTestId, getByText } = await render(
      <ThemeProvider>
        <FriendsScreen
          friends={friends}
          requests={requests}
          onFriendPress={onFriendPress}
          onAddFriend={onAddFriend}
          onAcceptRequest={onAcceptRequest}
        />
      </ThemeProvider>,
    );

    expect(getByText("Know when your friends are on the move.")).toBeTruthy();
    expect(getByText("Your friends")).toBeTruthy();
    expect(getByText("Pending requests")).toBeTruthy();
    expect(getByTestId("friends-motif")).toBeTruthy();

    await fireEvent.press(getByText("+  Add friend"));
    expect(onAddFriend).toHaveBeenCalledTimes(1);

    await fireEvent.press(getByText("Jamie Lee"));
    expect(onFriendPress).toHaveBeenCalledWith("user-jamie");

    await fireEvent.press(getByText("Accept"));
    expect(onAcceptRequest).toHaveBeenCalledWith("request-avery");
  });

  test("uses muted status copy in dark mode", async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, "dark");
    const { getByText } = await render(
      <ThemeProvider>
        <FriendsScreen
          friends={friends}
          requests={requests}
          onFriendPress={() => undefined}
          onAddFriend={() => undefined}
          onAcceptRequest={() => undefined}
        />
      </ThemeProvider>,
    );

    await waitFor(() => {
      const status = getByText("At Embarcadero");
      const style = Array.isArray(status.props.style) ? status.props.style : [status.props.style];
      expect(style).toEqual(
        expect.arrayContaining([expect.objectContaining({ color: dark.textMuted })]),
      );
    });
  });
});
