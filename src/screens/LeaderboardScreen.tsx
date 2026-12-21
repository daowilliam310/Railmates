import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AgencyTrainIcon } from "@/components/ArrivalsArt";
import { applyFont } from "@/components/applyFont";
import { AwardIcon } from "@/components/icons";
import { Card } from "@/components/Card";
import { HardShadow } from "@/components/HardShadow";
import { LeaderboardRow } from "@/components/LeaderboardRow";
import {
  type LeaderboardMetric,
  type LeaderboardPeriod,
  type LeaderboardView,
} from "@/data/mock/types";
import {
  borderWidth,
  borderWidthEmphasis,
  hardShadowOffset,
  primitives,
  radius,
  spacing,
  type FontStyle,
} from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

const metrics: { id: LeaderboardMetric; label: string }[] = [
  { id: "stations", label: "Stations" },
  { id: "distance", label: "Distance" },
  { id: "rideTime", label: "Ride time" },
];

const periods: { id: LeaderboardPeriod; label: string }[] = [
  { id: "weekly", label: "Weekly" },
  { id: "allTime", label: "All-time" },
];

type LeaderboardScreenProps = {
  agencyName: string;
  viewFor: (metric: LeaderboardMetric, period: LeaderboardPeriod) => LeaderboardView;
  onAgencyPress: () => void;
};

export function LeaderboardScreen({ agencyName, viewFor, onAgencyPress }: LeaderboardScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;
  const [metric, setMetric] = useState<LeaderboardMetric>("stations");
  const [period, setPeriod] = useState<LeaderboardPeriod>("weekly");
  const view = viewFor(metric, period);
  const ratio =
    view.progress.completed !== undefined && view.progress.total
      ? view.progress.completed / view.progress.total
      : null;

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: hardShadowOffset }}>
        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space5,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: spacing.space8,
            }}
          >
            <Text style={applyFont(theme.font.screenTitle, theme.text)}>Leaderboard</Text>
            <HardShadow color={theme.border} borderRadius={radius.pill}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={agencyName}
                onPress={onAgencyPress}
                style={{
                  height: 44,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: spacing.space6,
                  paddingHorizontal: spacing.space11,
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  borderWidth,
                  borderRadius: radius.pill,
                }}
              >
                <AgencyTrainIcon />
                <Text style={applyFont(theme.font.label, theme.text)}>{agencyName}</Text>
                <Text style={applyFont(theme.font.button, quiet)}>⌄</Text>
              </Pressable>
            </HardShadow>
          </View>
          <Text style={applyFont(theme.font.bodyMedium, quiet)}>{view.description}</Text>
        </View>

        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space10,
          }}
        >
          <Segment
            options={metrics}
            selected={metric}
            chipRadius={12}
            labelFont={theme.font.button}
            onSelect={setMetric}
          />
          <Segment
            options={periods}
            selected={period}
            chipRadius={radius.card}
            labelFont={theme.font.bodyBold}
            onSelect={setPeriod}
          />

          <Card
            borderWidth={borderWidthEmphasis}
            style={{
              gap: spacing.space7,
              paddingHorizontal: spacing.space14,
              paddingVertical: spacing.space13,
              backgroundColor: theme.pop,
            }}
          >
            <Text style={applyFont(theme.font.captionBold, primitives.ink)}>
              {view.progress.eyebrow}
            </Text>
            <Text style={applyFont(theme.font.progressValue, primitives.ink)}>
              {view.progress.value}
            </Text>
            {ratio !== null ? (
              <View
                style={{
                  height: 6,
                  borderRadius: 5,
                  backgroundColor: theme.progressTrack,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    width: `${Math.round(ratio * 100)}%`,
                    height: 6,
                    borderRadius: 5,
                    backgroundColor: primitives.ink,
                  }}
                />
              </View>
            ) : null}
            <Text style={applyFont(theme.font.caption, primitives.ink)}>
              {view.progress.caption}
            </Text>
          </Card>

          <View style={{ gap: spacing.space6 }}>
            {view.rows.map((row, index) => (
              <LeaderboardRow
                key={row.userId}
                rank={String(index + 1).padStart(2, "0")}
                initials={row.initials}
                name={row.name}
                value={row.value}
                highlighted={row.you}
              />
            ))}
          </View>

          <Card
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: spacing.space12,
              paddingHorizontal: spacing.space14,
              paddingVertical: spacing.space13,
            }}
          >
            <View style={{ flex: 1, gap: spacing.space3 }}>
              <Text style={applyFont(theme.font.button, theme.text)}>Bay Explorer</Text>
              <Text style={applyFont(theme.font.meta, quiet)}>
                Badge earned · 20 unique stations
              </Text>
            </View>
            <AwardIcon color={theme.accent} />
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Segment<T extends string>({
  options,
  selected,
  chipRadius,
  labelFont,
  onSelect,
}: {
  options: { id: T; label: string }[];
  selected: T;
  chipRadius: number;
  labelFont: FontStyle;
  onSelect: (id: T) => void;
}) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        gap: spacing.space4,
        padding: spacing.space4,
        borderRadius: radius.card,
        borderWidth,
        borderColor: theme.border,
        backgroundColor: theme.soft,
      }}
    >
      {options.map((option) => {
        const active = option.id === selected;
        return (
          <Pressable
            key={option.id}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(option.id)}
            style={{
              flex: 1,
              height: 44,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: chipRadius,
              backgroundColor: active ? theme.accent : "transparent",
              borderColor: active ? theme.border : "transparent",
              borderWidth: active ? borderWidth : 0,
            }}
          >
            <Text style={applyFont(labelFont, active ? primitives.ink : theme.text)}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
