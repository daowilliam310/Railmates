import { Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { Card } from "@/components/Card";
import { ClockIcon } from "@/components/icons";
import { spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type BannerState = "info" | "warning" | "offline" | "underground";

type BannerProps = {
  state: BannerState;
  title: string;
  message: string;
};

export function Banner({ state, title, message }: BannerProps) {
  const { theme } = useTheme();
  const backgroundColor =
    state === "info" ? theme.tint : state === "offline" ? theme.soft : theme.warn;

  return (
    <Card
      style={{
        backgroundColor,
        paddingHorizontal: spacing.space12,
        paddingVertical: spacing.space11,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "flex-start", gap: spacing.space10 }}>
        <ClockIcon color={theme.text} />
        <View style={{ flex: 1, gap: spacing.space3 }}>
          <Text style={applyFont(theme.font.bodyBold, theme.text)}>{title}</Text>
          <Text style={applyFont(theme.font.note, theme.text)}>{message}</Text>
        </View>
      </View>
    </Card>
  );
}
