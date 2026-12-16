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
  /** Stretch the button to the parent width. */
  fullWidth?: boolean;
  /**
   * Primary stroke, shadow, and label. Defaults to `theme.border`.
   * Accent buttons on the sign-in screen stay ink in both modes.
   */
  outlineColor?: string;
};

export function Button({
  label,
  onPress,
  tone = "primary",
  state = "default",
  style,
  fullWidth = false,
  outlineColor,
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
  const outline = outlineColor ?? theme.border;
  const stroke = tone === "primary" ? outline : theme.border;
  const labelColor = disabled
    ? theme.textMuted
    : tone === "secondary"
      ? theme.text
      : tone === "ghost"
        ? theme.border
        : outline;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[fullWidth ? { alignSelf: "stretch" } : null, style]}
    >
      {({ pressed }) => {
        const showShadow = state === "default" && !pressed;
        return (
          <HardShadow
            color={showShadow ? stroke : "transparent"}
            style={fullWidth ? { alignSelf: "stretch" } : undefined}
          >
            <View
              style={{
                height: 48,
                paddingHorizontal: spacing.space16,
                alignItems: "center",
                justifyContent: "center",
                alignSelf: fullWidth ? "stretch" : undefined,
                backgroundColor,
                borderColor: stroke,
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
