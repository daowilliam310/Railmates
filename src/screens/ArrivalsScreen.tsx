import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AgencyTrainIcon,
  LiveIndicator,
  RefreshClockIcon,
  SearchIcon,
  ThreeStopsMotif,
} from "@/components/ArrivalsArt";
import { applyFont } from "@/components/applyFont";
import { HardShadow } from "@/components/HardShadow";
import { StationCard, type StationArrival } from "@/components/StationCard";
import {
  TransitLoadingSkeletons,
  TransitOfflineCard,
  TransitUndergroundCard,
} from "@/components/TransitState";
import { type TransitFeedState } from "@/features/transit/useTransitPreview";
import { borderWidth, borderWidthEmphasis, hardShadowOffset, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type ArrivalsStation = {
  stationId: string;
  name: string;
  distance: string;
  arrivals: StationArrival[];
};

type ArrivalsScreenProps = {
  agencyName: string;
  stations: ArrivalsStation[];
  feed?: TransitFeedState;
  onAgencyPress: () => void;
  onStationPress: (stationId: string) => void;
};

const feedLabels: Record<TransitFeedState["status"], string> = {
  live: "Live now",
  loading: "Getting arrivals…",
  offline: "Offline",
  underground: "Last updated",
};

export function ArrivalsScreen({
  agencyName,
  stations,
  feed = { status: "live" },
  onAgencyPress,
  onStationPress,
}: ArrivalsScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const visible = stations.filter((station) => station.name.toLowerCase().includes(normalized));
  const searchLabel = `Search ${agencyName} stations`;
  const cached = feed.status === "underground" ? feed : null;

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: hardShadowOffset }}
      >
        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space5,
          }}
        >
          <View
            style={{
              position: "relative",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: spacing.space8,
            }}
          >
            <Text style={applyFont(theme.font.screenTitle, theme.text)}>Arrivals</Text>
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
            <View
              pointerEvents="none"
              style={{ position: "absolute", left: 140, top: 14 }}
              testID="arrivals-motif"
            >
              <ThreeStopsMotif />
            </View>
          </View>
          <Text style={applyFont(theme.font.bodyMedium, quiet)}>
            Find your next train in the Bay Area.
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: cached ? spacing.space10 : spacing.space12,
          }}
        >
          <HardShadow color={theme.border}>
            <View
              style={{
                height: 48,
                flexDirection: "row",
                alignItems: "center",
                gap: spacing.space8,
                paddingHorizontal: spacing.space12,
                backgroundColor: theme.card,
                borderColor: theme.border,
                borderWidth: borderWidthEmphasis,
                borderRadius: radius.card,
              }}
            >
              <SearchIcon mode={mode} />
              <TextInput
                accessibilityLabel={searchLabel}
                value={query}
                onChangeText={setQuery}
                placeholder={searchLabel}
                placeholderTextColor={quiet}
                autoCapitalize="none"
                autoCorrect={false}
                style={[applyFont(theme.font.field, theme.text), { flex: 1, padding: 0 }]}
              />
            </View>
          </HardShadow>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={applyFont(theme.font.sectionTitle, theme.text)}>Nearby stations</Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: spacing.space5,
              }}
            >
              <LiveIndicator />
              <Text style={applyFont(theme.font.captionBold, theme.accentText)}>
                {feedLabels[feed.status]}
              </Text>
            </View>
          </View>

          {feed.status === "loading" && (
            <TransitLoadingSkeletons label="Loading arrivals" count={4} />
          )}
          {feed.status === "offline" && (
            <TransitOfflineCard subject="arrivals" onRetry={feed.onRetry} />
          )}
          {cached && (
            <TransitUndergroundCard
              stationName={cached.stationName}
              detail="Arrival times may be out of date."
            />
          )}
          {(feed.status === "live" || cached) && (
            <>
              <View style={{ gap: spacing.space8 }}>
                {visible.map((station) => (
                  <StationCard
                    key={station.stationId}
                    name={station.name}
                    distance={station.distance}
                    arrivals={station.arrivals}
                    onPress={() => onStationPress(station.stationId)}
                  />
                ))}
              </View>

              <HardShadow color={theme.border}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: spacing.space8,
                    paddingHorizontal: spacing.space12,
                    paddingVertical: spacing.space10,
                    backgroundColor: theme.tint,
                    borderColor: theme.border,
                    borderWidth,
                    borderRadius: radius.card,
                  }}
                >
                  <RefreshClockIcon />
                  <Text style={applyFont(theme.font.captionSemi, theme.accentText)}>
                    {cached
                      ? `Cached arrivals · updated ${cached.updatedMinutesAgo} min ago`
                      : "Live estimates refresh every 30 seconds."}
                  </Text>
                </View>
              </HardShadow>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
