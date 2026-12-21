import { Pressable, View } from "react-native";

import { borderWidth, primitives, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type ToggleProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel: string;
};

export function Toggle({ value, onValueChange, accessibilityLabel }: ToggleProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      onPress={() => onValueChange(!value)}
      style={{
        width: 49,
        height: 28,
        borderRadius: radius.pill,
        borderWidth,
        borderColor: theme.border,
        backgroundColor: value ? theme.accent : theme.soft,
        paddingHorizontal: spacing.space4,
        justifyContent: "center",
        alignItems: value ? "flex-end" : "flex-start",
      }}
    >
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: radius.pill,
          backgroundColor: value ? primitives.ink : theme.toggleKnob,
        }}
      />
    </Pressable>
  );
}
