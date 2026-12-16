import { Pressable, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { applyFont } from "@/components/applyFont";
import { HardShadow } from "@/components/HardShadow";
import { borderWidthEmphasis, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type ButtonTone = "primary" | "secondary" | "ghost";
export type ButtonState = "default" | "pressed" | "disabled";

type ButtonProps = {
  label: string;
  onPress?: () => void;
  tone?: ButtonTone;
  state?: ButtonState;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  tone = "primary",
  state = "default",
  style,
}: ButtonProps) {
  const { theme } = useTheme();
  const disabled = state === "disabled";
  const backgroundColor = disabled
    ? theme.soft
    : tone === "secondary"
      ? theme.card
      : tone === "ghost"
        ? theme.pop
        : theme.accent;
  const labelColor = disabled ? theme.textMuted : tone === "secondary" ? theme.text : theme.border;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={style}
    >
      {({ pressed }) => {
        const showShadow = state === "default" && !pressed;
        return (
          <HardShadow color={showShadow ? theme.border : "transparent"}>
            <View
              style={{
                height: 48,
                paddingHorizontal: spacing.space16,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor,
                borderColor: theme.border,
                borderWidth: borderWidthEmphasis,
                borderRadius: radius.card,
              }}
            >
              <Text style={applyFont(theme.font.button, labelColor)}>{label}</Text>
            </View>
          </HardShadow>
        );
      }}
    </Pressable>
  );
}
