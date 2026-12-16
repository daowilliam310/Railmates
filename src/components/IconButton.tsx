import { type ReactNode } from "react";
import { Pressable, View } from "react-native";

import { HardShadow } from "@/components/HardShadow";
import { borderWidth, radius } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type IconButtonProps = {
  label: string;
  onPress?: () => void;
  background: "card" | "soft";
  children: ReactNode;
};

export function IconButton({ label, onPress, background, children }: IconButtonProps) {
  const { theme } = useTheme();

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}>
      <HardShadow color={theme.border}>
        <View
          style={{
            width: 44,
            height: 44,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: background === "soft" ? theme.soft : theme.card,
            borderColor: theme.border,
            borderWidth,
            borderRadius: radius.card,
          }}
        >
          {children}
        </View>
      </HardShadow>
    </Pressable>
  );
}
