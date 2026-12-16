import { type ReactNode } from "react";
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { hardShadow, hardShadowOffset, radius } from "@/theme/theme";

type HardShadowProps = {
  children: ReactNode;
  color: string;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
};

export function HardShadow({
  children,
  color,
  borderRadius = radius.card,
  style,
}: HardShadowProps) {
  if (Platform.OS === "android") {
    return (
      <View style={[styles.androidHost, style]} testID="hard-shadow">
        <View
          pointerEvents="none"
          testID="hard-shadow-offset"
          style={{
            position: "absolute",
            top: hardShadowOffset,
            left: hardShadowOffset,
            right: 0,
            bottom: 0,
            backgroundColor: color,
            borderRadius,
          }}
        />
        {children}
      </View>
    );
  }

  return (
    <View style={[hardShadow(color), { borderRadius }, style]} testID="hard-shadow">
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  androidHost: {
    paddingRight: hardShadowOffset,
    paddingBottom: hardShadowOffset,
  },
});
