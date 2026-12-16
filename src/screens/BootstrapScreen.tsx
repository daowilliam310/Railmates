import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/theme/useTheme";

export function BootstrapScreen() {
  const { theme } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <Text
        style={{
          color: theme.text,
          fontFamily: theme.font.display.fontFamily,
          fontSize: theme.font.display.fontSize,
          lineHeight: theme.font.display.lineHeight,
          letterSpacing: theme.font.display.letterSpacing,
        }}
      >
        Railmates
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
