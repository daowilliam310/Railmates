import { Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { LineChip } from "@/components/LineChip";
import { spacing, type LineName } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type ArrivalRowProps = {
  line: LineName;
  destination: string;
  eta: string;
};

export function ArrivalRow({ line, destination, eta }: ArrivalRowProps) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        height: 34,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.space8,
      }}
    >
      <LineChip line={line} label={destination} />
      <Text style={applyFont(theme.font.eta, theme.text)}>{eta}</Text>
    </View>
  );
}
