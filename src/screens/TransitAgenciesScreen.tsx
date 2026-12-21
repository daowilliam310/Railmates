import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { applyFont } from "@/components/applyFont";
import { Card } from "@/components/Card";
import { ScreenHeader } from "@/components/ScreenHeader";
import { type Agency } from "@/data/mock/types";
import { borderWidth, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type TransitAgenciesScreenProps = {
  currentAgency: Agency;
  futureAgencies: readonly Agency[];
  onBack: () => void;
};

export function TransitAgenciesScreen({
  currentAgency,
  futureAgencies,
  onBack,
}: TransitAgenciesScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;
  const { region, stationCount } = currentAgency;

  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScreenHeader title="Network" showFavorite={false} onBack={onBack} />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.space16,
          paddingTop: spacing.space8,
          paddingBottom: spacing.space12,
          gap: spacing.space12,
        }}
      >
        <Text accessibilityRole="header" style={applyFont(theme.font.networkTitle, theme.text)}>
          Transit agencies
        </Text>
        <Text style={applyFont(theme.font.bodyMediumLarge, quiet)}>
          Railmates starts in the Bay Area. Other networks can be added without changing how the app
          works.
        </Text>
        <Card
          borderWidth={borderWidth}
          style={{ backgroundColor: theme.tint, gap: spacing.space5, padding: spacing.space14 }}
        >
          <Text style={applyFont(theme.font.captionBold, theme.accentText)}>
            Your current network
          </Text>
          <Text style={applyFont(theme.font.networkName, theme.text)}>{currentAgency.name}</Text>
          <Text style={applyFont(theme.font.body, quiet)}>
            {stationCount === undefined
              ? region
              : `${region} · ${stationCount} ${stationCount === 1 ? "station" : "stations"}`}
          </Text>
        </Card>
        <Text accessibilityRole="header" style={applyFont(theme.font.subheading, theme.text)}>
          Future networks
        </Text>
        {futureAgencies.map((agency) => (
          <Card
            key={agency.agencyId}
            borderWidth={borderWidth}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.space10,
              paddingHorizontal: spacing.space13,
              paddingVertical: spacing.space11,
            }}
          >
            <View style={{ flex: 1, gap: spacing.space3 }}>
              <Text style={applyFont(theme.font.button, theme.text)}>{agency.name}</Text>
              <Text style={applyFont(theme.font.note, quiet)}>{agency.region}</Text>
            </View>
            <Text
              style={[
                applyFont(theme.font.captionBold, quiet),
                { flexShrink: 1, textAlign: "right" },
              ]}
            >
              Not yet available
            </Text>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
