import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthBrandPanel } from "@/components/AuthBrandPanel";
import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { borderWidthHairline, primitives, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type SignInScreenProps = {
  onSignIn: () => void;
  onCreateAccount: () => void;
};

export function SignInScreen({ onSignIn, onCreateAccount }: SignInScreenProps) {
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
          <Text style={applyFont(theme.font.heading, theme.text)}>Welcome aboard</Text>
          <Text style={applyFont(theme.font.bodyMedium, quiet)}>
            Sign in to see what’s arriving near you.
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
            placeholder="Enter your password"
            placeholderColor={quiet}
            accessibilityLabel="Password"
            secureTextEntry
          />
        </View>

        <Button label="Sign in" fullWidth outlineColor={primitives.ink} onPress={onSignIn} />

        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.space9 }}>
          <View style={{ flex: 1, height: borderWidthHairline, backgroundColor: theme.edge }} />
          <Text style={applyFont(theme.font.caption, quiet)}>or continue with</Text>
          <View style={{ flex: 1, height: borderWidthHairline, backgroundColor: theme.edge }} />
        </View>

        <Button label="Continue with Apple" tone="secondary" fullWidth onPress={onSignIn} />
        <Button label="Continue with Google" tone="secondary" fullWidth onPress={onSignIn} />

        <Pressable
          accessibilityRole="button"
          onPress={onCreateAccount}
          style={{
            height: 44,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: spacing.space5,
          }}
        >
          <Text style={applyFont(theme.font.body, quiet)}>New to Railmates?</Text>
          <Text style={applyFont(theme.font.bodyBold, theme.accentText)}>Sign up</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
