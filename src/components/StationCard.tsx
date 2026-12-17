import { Pressable, Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { Card } from "@/components/Card";
import { ChevronIcon } from "@/components/icons";
import { LineChip } from "@/components/LineChip";
import { spacing, type LineName } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type StationArrival = {
  line: LineName;
  label: string;
};

type StationCardProps = {
  name: string;
  distance: string;
  arrivals: StationArrival[];
  onPress?: () => void;
};

export function StationCard({ name, distance, arrivals, onPress }: StationCardProps) {
  const { theme, mode } = useTheme();
  const distanceColor = mode === "dark" ? theme.textMuted : theme.text;

  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Card
        style={{
          paddingHorizontal: spacing.space13,
          paddingVertical: spacing.space12,
          gap: spacing.space10,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: spacing.space8,
          }}
        >
          <View style={{ gap: spacing.space2, flexShrink: 1 }}>
            <Text style={applyFont(theme.font.emphasis, theme.text)}>{name}</Text>
            <Text style={applyFont(theme.font.caption, distanceColor)}>{distance}</Text>
          </View>
          <ChevronIcon color={theme.textMuted} />
        </View>
        <View style={{ flexDirection: "row", gap: spacing.space5 }}>
          {arrivals.map((arrival) => (
            <LineChip
              key={`${arrival.line}-${arrival.label}`}
              line={arrival.line}
              label={arrival.label}
            />
          ))}
        </View>
      </Card>
    </Pressable>
  );
}
