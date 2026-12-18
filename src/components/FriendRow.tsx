import { Pressable, Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { Card } from "@/components/Card";
import { ChevronIcon } from "@/components/icons";
import { borderWidth, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type FriendRowProps = {
  initials: string;
  name: string;
  status: string;
  onPress?: () => void;
};

export function FriendRow({ initials, name, status, onPress }: FriendRowProps) {
  const { theme, mode } = useTheme();
  const statusColor = mode === "dark" ? theme.textMuted : theme.text;

  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Card
        style={{
          height: 64,
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.space10,
          paddingHorizontal: spacing.space12,
          paddingVertical: spacing.space8,
        }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: radius.avatar,
            borderWidth,
            borderColor: theme.border,
            backgroundColor: theme.tint,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={applyFont(theme.font.label, theme.accentText)}>{initials}</Text>
        </View>
        <View style={{ flex: 1, gap: spacing.space3 }}>
          <Text style={applyFont(theme.font.button, theme.text)}>{name}</Text>
          <Text style={applyFont(theme.font.meta, statusColor)}>{status}</Text>
        </View>
        <ChevronIcon color={theme.textMuted} />
      </Card>
    </Pressable>
  );
}
