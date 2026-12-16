import { Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { Card } from "@/components/Card";
import { CloseIcon } from "@/components/icons";
import { IconButton } from "@/components/IconButton";
import { radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type SheetStop = {
  name: string;
  eta: string;
};

type BottomSheetProps = {
  title: string;
  riderStatus: string;
  stops: SheetStop[];
  onClose?: () => void;
};

export function BottomSheet({ title, riderStatus, stops, onClose }: BottomSheetProps) {
  const { theme } = useTheme();

  return (
    <Card
      style={{
        paddingHorizontal: spacing.space16,
        paddingVertical: spacing.space12,
        gap: spacing.space8,
      }}
    >
      <View
        style={{
          width: 32,
          height: 4,
          borderRadius: radius.handle,
          backgroundColor: theme.edge,
        }}
      />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: spacing.space8,
        }}
      >
        <Text style={[applyFont(theme.font.subheading, theme.text), { flex: 1 }]}>{title}</Text>
        <IconButton label="Close" background="soft" onPress={onClose}>
          <CloseIcon color={theme.text} />
        </IconButton>
      </View>
      <Text style={applyFont(theme.font.bodyMedium, theme.text)}>{riderStatus}</Text>
      {stops.map((stop) => (
        <View
          key={stop.name}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: spacing.space8,
          }}
        >
          <Text style={applyFont(theme.font.bodyMedium, theme.text)}>{stop.name}</Text>
          <Text style={applyFont(theme.font.bodyBold, theme.accentText)}>{stop.eta}</Text>
        </View>
      ))}
    </Card>
  );
}
