import { Pressable, Text } from "react-native";

import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { RouteShell } from "@/screens/RouteShell";
import { useTheme } from "@/theme/useTheme";

type SignInScreenProps = {
  onContinue: () => void;
  onCreateAccount: () => void;
};

export function SignInScreen({ onContinue, onCreateAccount }: SignInScreenProps) {
  const { theme } = useTheme();

  return (
    <RouteShell
      title="Sign in"
      detail="The account service is not connected. Continue uses the local Jamie Lee fixture."
      edges={["top", "bottom"]}
    >
      <Button label="Continue" onPress={onContinue} />
      <Pressable accessibilityRole="button" onPress={onCreateAccount}>
        <Text style={applyFont(theme.font.button, theme.accent)}>Create account</Text>
      </Pressable>
    </RouteShell>
  );
}
