import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthBrandPanel } from "@/components/AuthBrandPanel";
import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { borderWidthHairline, primitives, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type CreateAccountScreenProps = {
  onCreateAccount: (email: string) => void;
  onSocialSignIn: () => void;
  onSignIn: () => void;
};

export function CreateAccountScreen({
  onCreateAccount,
  onSocialSignIn,
  onSignIn,
}: CreateAccountScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: spacing.space16,
          paddingVertical: spacing.space8,
          gap: spacing.space12,
        }}
      >
        <AuthBrandPanel />

        <View style={{ gap: spacing.space3 }}>
          <Text style={applyFont(theme.font.heading, theme.text)}>Create your account</Text>
          <Text style={applyFont(theme.font.bodyMedium, quiet)}>
            Get live arrivals and ride with friends.
          </Text>
        </View>

        <View style={{ gap: spacing.space4, alignSelf: "stretch" }}>
          <Text style={applyFont(theme.font.label, theme.text)}>Email</Text>
          <Input
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderColor={quiet}
            accessibilityLabel="Email"
            keyboardType="email-address"
          />
        </View>

        <View style={{ gap: spacing.space4, alignSelf: "stretch" }}>
          <Text style={applyFont(theme.font.label, theme.text)}>Password</Text>
          <Input
            value={password}
            onChangeText={setPassword}
            placeholder="At least 8 characters"
            placeholderColor={quiet}
            accessibilityLabel="Password"
            secureTextEntry
          />
        </View>

        <Button
          label="Create account"
          fullWidth
          outlineColor={primitives.ink}
          onPress={() => {
            const trimmed = email.trim();
            if (trimmed.length > 0) {
              onCreateAccount(trimmed);
            }
          }}
        />

        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.space9 }}>
          <View style={{ flex: 1, height: borderWidthHairline, backgroundColor: theme.edge }} />
          <Text style={applyFont(theme.font.caption, quiet)}>or continue with</Text>
          <View style={{ flex: 1, height: borderWidthHairline, backgroundColor: theme.edge }} />
        </View>

        <Button label="Continue with Apple" tone="secondary" fullWidth onPress={onSocialSignIn} />
        <Button label="Continue with Google" tone="secondary" fullWidth onPress={onSocialSignIn} />

        <Pressable
          accessibilityRole="button"
          onPress={onSignIn}
          style={{
            height: 44,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: spacing.space5,
          }}
        >
          <Text style={applyFont(theme.font.body, quiet)}>Already have an account?</Text>
          <Text style={applyFont(theme.font.bodyBold, theme.accentText)}>Sign in</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
