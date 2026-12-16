import { type ReactNode } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { applyFont } from "@/components/applyFont";
import { spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type RouteShellProps = {
  title: string;
  detail?: string;
  children?: ReactNode;
  edges?: ("top" | "bottom" | "left" | "right")[];
};

export function RouteShell({ title, detail, children, edges = ["top"] }: RouteShellProps) {
  const { theme } = useTheme();

  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={{ flex: 1, padding: spacing.space16, gap: spacing.space12 }}>
        <Text style={applyFont(theme.font.heading, theme.text)}>{title}</Text>
        {detail ? <Text style={applyFont(theme.font.body, theme.textMuted)}>{detail}</Text> : null}
        {children}
      </View>
    </SafeAreaView>
  );
}
