import { useState } from "react";
import { useRouter } from "expo-router";

import { initialsFrom } from "@/data/mock/accounts";
import { friendRequests as fixtureRequests, friends as fixtureFriends } from "@/data/mock/social";
import { friendStatus } from "@/data/mock/selectors";
import { type Friend, type FriendRequest } from "@/data/mock/types";
import { FriendsScreen } from "@/screens/FriendsScreen";

export default function FriendsRoute() {
  const router = useRouter();
  const [friends, setFriends] = useState<Friend[]>(fixtureFriends);
  const [requests, setRequests] = useState<FriendRequest[]>(fixtureRequests);

  return (
    <FriendsScreen
      friends={friends.map((friend) => ({
        userId: friend.userId,
        initials: friend.initials,
        name: friend.name,
        status: friendStatus(friend),
      }))}
      requests={requests.map((request) => ({
        requestId: request.requestId,
        name: request.name,
        message: request.message,
      }))}
      onFriendPress={(userId) => {
        router.push({ pathname: "/friend/[userId]", params: { userId } });
      }}
      onAddFriend={() => {
        // TODO: Adding a friend is not connected.
      }}
      onAcceptRequest={(requestId) => {
        const request = requests.find((item) => item.requestId === requestId);
        if (!request) {
          return;
        }
        setRequests((current) => current.filter((item) => item.requestId !== requestId));
        setFriends((current) => [
          ...current,
          {
            userId: `user-${request.requestId}`,
            name: request.name,
            initials: initialsFrom(request.name),
            sharing: false,
            ride: null,
            recentStationIds: [],
          },
        ]);
      }}
    />
  );
}
