import { Button } from "@/components/Button";
import { RouteShell } from "@/screens/RouteShell";

type ProfileScreenProps = {
  name: string;
  onSignOut: () => void;
};

export function ProfileScreen({ name, onSignOut }: ProfileScreenProps) {
  return (
    <RouteShell title="Profile" detail={name}>
      <Button label="Sign out" tone="secondary" onPress={onSignOut} />
    </RouteShell>
  );
}
