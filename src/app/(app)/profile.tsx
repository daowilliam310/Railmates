import { useAuth } from "@/features/auth/AuthProvider";
import { ProfileScreen } from "@/screens/ProfileScreen";

export default function ProfileRoute() {
  const { account, signOut } = useAuth();
  return <ProfileScreen name={account?.displayName ?? "Rider"} onSignOut={signOut} />;
}
