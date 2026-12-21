import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { ScreenHeader } from "@/components/ScreenHeader";
import { Toggle } from "@/components/Toggle";
import { borderWidth, borderWidthEmphasis, hardShadowOffset, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type RideAudience = {
  userId: string;
  name: string;
  allowed: boolean;
};

type RideSharingScreenProps = {
  audience: RideAudience[];
  onBack: () => void;
};

const sharingCopy = {
  headline: "Share the ride, not your location.",
  explanation:
    "Only approved friends can see your line and next station, and only while you’re riding. Exact GPS and location trails are never shared.",
};

const pausedCopy = {
  headline: "Ride sharing is paused",
  explanation:
    "Friends can’t see your ride status right now. Your friend permissions are saved for when you resume.",
};

export function RideSharingScreen({ audience, onBack }: RideSharingScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;
  const [shareStatus, setShareStatus] = useState(true);
  const [onBart, setOnBart] = useState(false);
  const [allowed, setAllowed] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(audience.map((friend) => [friend.userId, friend.allowed])),
  );
  const copy = shareStatus ? sharingCopy : pausedCopy;

  function pause() {
    setShareStatus(false);
    setOnBart(false);
  }

  function resume() {
    setShareStatus(true);
  }

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScreenHeader title="Privacy" showFavorite={false} onBack={onBack} />
      <ScrollView contentContainerStyle={{ paddingBottom: hardShadowOffset }}>
        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space12,
          }}
        >
          <Text style={applyFont(theme.font.settingsTitle, theme.text)}>Ride sharing</Text>

          <Card
            borderWidth={borderWidthEmphasis}
            style={{
              gap: spacing.space8,
              paddingHorizontal: spacing.space14,
              paddingVertical: spacing.space13,
              backgroundColor: theme.tint,
            }}
          >
            <Text style={applyFont(theme.font.directionTitle, theme.text)}>{copy.headline}</Text>
            <Text style={applyFont(theme.font.bodyMedium, quiet)}>{copy.explanation}</Text>
          </Card>

          <Card
            borderWidth={borderWidth}
            style={{
              gap: spacing.space8,
              paddingHorizontal: spacing.space14,
              paddingVertical: spacing.space13,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: spacing.space12,
              }}
            >
              <View style={{ flex: 1, gap: spacing.space3 }}>
                <Text style={applyFont(theme.font.button, theme.text)}>Share my ride status</Text>
                <Text style={applyFont(theme.font.meta, quiet)}>
                  Allow approved friends to see your ride.
                </Text>
              </View>
              <Toggle
                accessibilityLabel="Share my ride status"
                value={shareStatus}
                onValueChange={(next) => {
                  setShareStatus(next);
                  if (!next) {
                    setOnBart(false);
                  }
                }}
              />
            </View>
            <View style={{ height: 1, backgroundColor: theme.edge }} />
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: spacing.space12,
              }}
            >
              <View style={{ flex: 1, gap: spacing.space3 }}>
                <Text style={applyFont(theme.font.button, theme.text)}>I’m on BART</Text>
                <Text style={applyFont(theme.font.meta, quiet)}>
                  Manually start a ride if detection fails.
                </Text>
              </View>
              <Toggle accessibilityLabel="I’m on BART" value={onBart} onValueChange={setOnBart} />
            </View>
          </Card>

          <Button
            label={shareStatus ? "Pause sharing" : "Resume sharing"}
            tone="secondary"
            fullWidth
            onPress={shareStatus ? pause : resume}
          />

          <Text style={applyFont(theme.font.audienceTitle, theme.text)}>Who can see my ride</Text>
          <Card
            borderWidth={borderWidth}
            style={{
              gap: spacing.space8,
              paddingHorizontal: spacing.space14,
              paddingVertical: spacing.space13,
            }}
          >
            {audience.map((friend, index) => (
              <View key={friend.userId} style={{ gap: spacing.space8 }}>
                {index > 0 ? <View style={{ height: 1, backgroundColor: theme.edge }} /> : null}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: spacing.space12,
                  }}
                >
                  <Text style={[applyFont(theme.font.button, theme.text), { flex: 1 }]}>
                    {friend.name}
                  </Text>
                  <Toggle
                    accessibilityLabel={friend.name}
                    value={allowed[friend.userId] ?? false}
                    onValueChange={(next) => {
                      setAllowed((current) => ({ ...current, [friend.userId]: next }));
                    }}
                  />
                </View>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
