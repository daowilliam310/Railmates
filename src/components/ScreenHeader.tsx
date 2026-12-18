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
  favorite?: boolean;
  /** Station detail shows the star. Friend detail keeps an empty balance. */
  showFavorite?: boolean;
};

export function ScreenHeader({
  title,
  onBack,
  onFavorite,
  favorite = false,
  showFavorite = true,
}: ScreenHeaderProps) {
  const { theme, mode } = useTheme();
  const titleColor = mode === "dark" ? theme.textMuted : theme.text;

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
      <Text style={[applyFont(theme.font.bodyBold, titleColor), { flex: 1, textAlign: "center" }]}>
        {title}
      </Text>
      {showFavorite ? (
        <IconButton
          label={favorite ? "Remove favorite" : "Favorite"}
          background="card"
          onPress={onFavorite}
        >
          <StarIcon color={theme.accent} filled={favorite} />
        </IconButton>
      ) : (
        <View style={{ width: 44, height: 44 }} />
      )}
    </View>
  );
}
