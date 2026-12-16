import { Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { borderWidth, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type CountBadgeProps = {
  count: string;
};

export function CountBadge({ count }: CountBadgeProps) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        alignSelf: "flex-start",
        paddingHorizontal: spacing.space8,
        paddingVertical: spacing.space4,
        borderRadius: radius.pill,
        borderWidth,
        borderColor: theme.border,
        backgroundColor: theme.accent,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={applyFont(theme.font.bodyBold, theme.text)}>{count}</Text>
    </View>
  );
}
