import { Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { BackIcon, StarIcon } from "@/components/icons";
import { IconButton } from "@/components/IconButton";
import { spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type ScreenHeaderProps = {
  title: string;
  onBack?: () => void;
  onFavorite?: () => void;
};

export function ScreenHeader({ title, onBack, onFavorite }: ScreenHeaderProps) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        height: 52,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: spacing.space16,
        gap: spacing.space8,
      }}
    >
      <IconButton label="Back" background="card" onPress={onBack}>
        <BackIcon color={theme.accent} />
      </IconButton>
      <Text style={[applyFont(theme.font.bodyBold, theme.text), { flex: 1, textAlign: "center" }]}>
        {title}
      </Text>
      <IconButton label="Favorite" background="card" onPress={onFavorite}>
        <StarIcon color={theme.accent} />
      </IconButton>
    </View>
  );
}
