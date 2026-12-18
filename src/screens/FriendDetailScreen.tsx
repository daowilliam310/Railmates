import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { TrainIcon } from "@/components/icons";
import { ScreenHeader } from "@/components/ScreenHeader";
import { borderWidth, hardShadowOffset, primitives, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type FriendTrainSummary = {
  destination: string;
  stopName: string;
  eta: string;
};

type FriendDetailScreenProps = {
  name: string;
  initials: string;
  headline: string;
  train: FriendTrainSummary | null;
  recentStations: string[];
  onBack: () => void;
  onViewTrain?: () => void;
};

export function FriendDetailScreen({
  name,
  initials,
  headline,
  train,
  recentStations,
  onBack,
  onViewTrain,
}: FriendDetailScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;
  const riding = headline.startsWith("Riding");
  const headlineColor =
    mode === "dark" ? (riding ? theme.accentText : theme.textMuted) : theme.text;

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScreenHeader title="Friend details" showFavorite={false} onBack={onBack} />
      <ScrollView contentContainerStyle={{ paddingBottom: hardShadowOffset }}>
        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space14,
          }}
        >
          <Card
            style={{
              gap: spacing.space7,
              padding: spacing.space16,
              backgroundColor: theme.tint,
            }}
          >
            <View
              style={{
                width: 54,
                height: 54,
                borderRadius: 32,
                borderWidth,
                borderColor: theme.border,
                backgroundColor: theme.accent,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={[
                  applyFont(theme.font.button, primitives.ink),
                  { fontSize: 17, lineHeight: 22 },
                ]}
              >
                {initials}
              </Text>
            </View>
            <Text style={applyFont(theme.font.friendName, theme.text)}>{name}</Text>
            <Text style={applyFont(theme.font.button, headlineColor)}>{headline}</Text>
          </Card>

          {train ? (
            <Card
              borderWidth={borderWidth}
              style={{
                gap: spacing.space8,
                paddingHorizontal: spacing.space14,
                paddingVertical: spacing.space13,
              }}
            >
              <Text
                style={applyFont(
                  theme.font.captionBold,
                  mode === "dark" ? theme.accentText : theme.text,
                )}
              >
                Current train
              </Text>
              <Text style={applyFont(theme.font.rideTitle, theme.text)}>{train.destination}</Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: spacing.space12,
                }}
              >
                <View style={{ flex: 1, gap: spacing.space3 }}>
                  <Text style={applyFont(theme.font.button, theme.text)}>{train.stopName}</Text>
                  <Text
                    style={applyFont(theme.font.meta, quiet)}
                  >{`Next stop · ETA ${train.eta}`}</Text>
                </View>
                <TrainIcon color={theme.accent} />
              </View>
            </Card>
          ) : null}

          {train && onViewTrain ? (
            <Button
              label="View train on map"
              tone="ghost"
              outlineColor={primitives.ink}
              fullWidth
              onPress={onViewTrain}
            />
          ) : null}

          <Card
            borderWidth={borderWidth}
            style={{
              gap: spacing.space8,
              paddingHorizontal: spacing.space14,
              paddingVertical: spacing.space13,
            }}
          >
            <Text style={applyFont(theme.font.subheading, theme.text)}>
              Recent stations visited
            </Text>
            <Text style={applyFont(theme.font.meta, quiet)}>
              Station names only. No routes or exact location.
            </Text>
            {recentStations.map((station) => (
              <View key={station} style={{ gap: spacing.space8 }}>
                <View style={{ height: 1, backgroundColor: theme.edge }} />
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: spacing.space12,
                  }}
                >
                  <Text style={applyFont(theme.font.button, theme.text)}>{station}</Text>
                  <TrainIcon color={theme.accent} />
                </View>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
