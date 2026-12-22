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
   * Stroke, shadow, and label for primary and ghost buttons. Defaults to `theme.border`.
   * Sign-in and View live map stay ink in both modes.
   */
  outlineColor?: string;
  /** Override the enabled label color independently of the outline. */
  labelColor?: string;
};

export function Button({
  label,
  onPress,
  tone = "primary",
  state = "default",
  style,
  fullWidth = false,
  outlineColor,
  labelColor,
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
  const stroke = tone === "secondary" ? theme.border : outline;
  const textColor = disabled
    ? theme.textMuted
    : (labelColor ?? (tone === "secondary" ? theme.text : outline));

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
              <Text style={applyFont(theme.font.button, textColor)}>{label}</Text>
            </View>
          </HardShadow>
        );
      }}
    </Pressable>
  );
}
