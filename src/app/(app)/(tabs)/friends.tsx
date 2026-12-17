import { friends } from "@/data/mock/social";
import { friendStatus } from "@/data/mock/selectors";
import { RouteShell } from "@/screens/RouteShell";

export default function FriendsRoute() {
  const friend = friends[0];
  const detail = friend ? `${friend.name}. ${friendStatus(friend)}` : "No friends";
  return <RouteShell title="Friends" detail={detail} />;
}
