import { type ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";

import { HardShadow } from "@/components/HardShadow";
import { borderWidthEmphasis, radius } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  shadow?: boolean;
  borderWidth?: number;
};

export function Card({
  children,
  style,
  shadow = true,
  borderWidth = borderWidthEmphasis,
}: CardProps) {
  const { theme } = useTheme();
  const face = (
    <View
      style={[
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          borderWidth,
          borderRadius: radius.card,
        },
        style,
      ]}
    >
      {children}
    </View>
  );

  if (!shadow) {
    return face;
  }

  return (
    <HardShadow color={theme.border} borderRadius={radius.card}>
      {face}
    </HardShadow>
  );
}
