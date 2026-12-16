import { Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { HardShadow } from "@/components/HardShadow";
import { BrandTrainIcon, HappyTrainSticker } from "@/components/SignInArt";
import { borderWidth, borderWidthEmphasis, primitives, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export function AuthBrandPanel() {
  const { theme } = useTheme();

  return (
    <HardShadow color={primitives.ink} style={{ alignSelf: "stretch" }}>
      <View
        style={{
          overflow: "hidden",
          backgroundColor: theme.accent,
          borderColor: primitives.ink,
          borderWidth: borderWidthEmphasis,
          borderRadius: radius.card,
          padding: spacing.space17,
          gap: spacing.space5,
        }}
      >
        <View
          style={{
            width: 43,
            height: 43,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.pop,
            borderColor: primitives.ink,
            borderWidth,
            borderRadius: radius.card,
          }}
        >
          <BrandTrainIcon />
        </View>
        <Text style={applyFont(theme.font.display, primitives.ink)}>Railmates</Text>
        <Text style={applyFont(theme.font.bodyMedium, primitives.ink)}>
          Catch the train. Keep up with friends.
        </Text>
        <View style={{ position: "absolute", left: 243, top: 11 }}>
          <HappyTrainSticker />
        </View>
      </View>
    </HardShadow>
  );
}
