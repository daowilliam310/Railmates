import { useState } from "react";
import { Text } from "react-native";

import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { RouteShell } from "@/screens/RouteShell";
import { spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type CreateAccountScreenProps = {
  onSubmit: (input: { displayName: string; email: string }) => void;
};

export function CreateAccountScreen({ onSubmit }: CreateAccountScreenProps) {
  const { theme } = useTheme();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const ready = displayName.trim().length > 0 && email.trim().length > 0;

  return (
    <RouteShell
      title="Create account"
      detail="This account stays on the device until an account service exists."
      edges={["top", "bottom"]}
    >
      <Input
        value={displayName}
        onChangeText={setDisplayName}
        placeholder="Your name"
        accessibilityLabel="Name"
      />
      <Input
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        accessibilityLabel="Email"
        keyboardType="email-address"
      />
      <Button
        label="Continue"
        state={ready ? "default" : "disabled"}
        onPress={() => onSubmit({ displayName, email })}
      />
      {ready ? null : (
        <Text
          style={[applyFont(theme.font.caption, theme.textMuted), { marginTop: -spacing.space4 }]}
        >
          Name and email are required.
        </Text>
      )}
    </RouteShell>
  );
}
