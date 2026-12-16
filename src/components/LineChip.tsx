import { Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { borderWidth, radius, spacing, type LineName } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type LineChipProps = {
  line: LineName;
  label: string;
};

export function LineChip({ line, label }: LineChipProps) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.space4,
        paddingHorizontal: spacing.space7,
        paddingVertical: spacing.space5,
        borderRadius: radius.pill,
        borderWidth,
        borderColor: theme.border,
        backgroundColor: theme.lineSurface[line],
        alignSelf: "flex-start",
      }}
    >
      <View
        style={{
          width: 6,
          height: 6,
          borderRadius: radius.pill,
          backgroundColor: theme.lines[line],
        }}
      />
      <Text style={applyFont(theme.font.chip, theme.text)}>{label}</Text>
    </View>
  );
}
