import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThreeStopsMotif } from "@/components/ArrivalsArt";
import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { FriendRow } from "@/components/FriendRow";
import { borderWidth, hardShadowOffset, primitives, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type FriendsListItem = {
  userId: string;
  initials: string;
  name: string;
  status: string;
};

export type FriendRequestItem = {
  requestId: string;
  name: string;
  message: string;
};

type FriendsScreenProps = {
  friends: FriendsListItem[];
  requests: FriendRequestItem[];
  onFriendPress: (userId: string) => void;
  onAddFriend: () => void;
  onAcceptRequest: (requestId: string) => void;
};

export function FriendsScreen({
  friends,
  requests,
  onFriendPress,
  onAddFriend,
  onAcceptRequest,
}: FriendsScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: hardShadowOffset }}>
        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space5,
          }}
        >
          <View style={{ position: "relative", minHeight: 45, justifyContent: "center" }}>
            <Text style={applyFont(theme.font.screenTitle, theme.text)}>Friends</Text>
            <View
              pointerEvents="none"
              style={{ position: "absolute", left: 128, top: 14 }}
              testID="friends-motif"
            >
              <ThreeStopsMotif />
            </View>
          </View>
          <Text style={applyFont(theme.font.bodyMedium, quiet)}>
            Know when your friends are on the move.
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space12,
          }}
        >
          <View
            style={{
              minHeight: 48,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: spacing.space8,
            }}
          >
            <Text style={applyFont(theme.font.sectionTitle, theme.text)}>Your friends</Text>
            <Button
              label="+  Add friend"
              tone="ghost"
              outlineColor={primitives.ink}
              onPress={onAddFriend}
            />
          </View>

          {friends.map((friend) => (
            <FriendRow
              key={friend.userId}
              initials={friend.initials}
              name={friend.name}
              status={friend.status}
              onPress={() => onFriendPress(friend.userId)}
            />
          ))}

          <Text style={applyFont(theme.font.subheading, theme.text)}>Pending requests</Text>
          {requests.map((request) => (
            <Card
              key={request.requestId}
              borderWidth={borderWidth}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: spacing.space12,
                paddingHorizontal: spacing.space14,
                paddingVertical: spacing.space13,
              }}
            >
              <View style={{ flex: 1, gap: spacing.space3 }}>
                <Text style={applyFont(theme.font.button, theme.text)}>{request.name}</Text>
                <Text style={applyFont(theme.font.meta, quiet)}>{request.message}</Text>
              </View>
              <Button
                label="Accept"
                tone="ghost"
                outlineColor={primitives.ink}
                onPress={() => onAcceptRequest(request.requestId)}
              />
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
