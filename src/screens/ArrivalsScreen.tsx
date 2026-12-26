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
  BartDepartureProblemCard,
  TransitEmptyCard,
  TransitLoadingSkeletons,
  TransitOfflineCard,
  TransitSharingOffCard,
  TransitUndergroundCard,
} from "@/components/TransitState";
import { type BartDepartureProblem } from "@/features/transit/useBartDepartures";
import { type TransitFeedState } from "@/features/transit/useTransitPreview";
import { borderWidth, borderWidthEmphasis, hardShadowOffset, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type ArrivalsStation = {
  stationId: string;
  name: string;
  distance: string;
  arrivals: StationArrival[];
  emptyMessage?: string;
};

type ArrivalsFeedState =
  Exclude<TransitFeedState, { status: "empty" }> | BartDepartureProblem | { status: "mock" };

type ArrivalsScreenProps = {
  agencyName: string;
  stations: ArrivalsStation[];
  feed?: ArrivalsFeedState;
  sectionTitle?: string;
  initialQuery?: string;
  onSharingSettings?: () => void;
  onAgencyPress: () => void;
  onStationPress: (stationId: string) => void;
};

const feedLabels: Record<ArrivalsFeedState["status"], string> = {
  live: "Live now",
  loading: "Getting arrivals…",
  offline: "Offline",
  underground: "Last updated",
  cached: "Last reported",
  unavailable: "Unavailable",
  mock: "Mock estimates",
};

export function ArrivalsScreen({
  agencyName,
  stations,
  feed = { status: "live" },
  sectionTitle = "Nearby stations",
  initialQuery = "",
  onSharingSettings,
  onAgencyPress,
  onStationPress,
}: ArrivalsScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;
  const [query, setQuery] = useState(initialQuery);
  const normalized = query.trim().toLowerCase();
  const visible = stations.filter((station) => station.name.toLowerCase().includes(normalized));
  const searchLabel = `Search ${agencyName} stations`;
  const cached = feed.status === "underground" ? feed : null;
  const isMock = feed.status === "mock";
  const bartProblem = feed.status === "cached" || feed.status === "unavailable" ? feed : null;
  const showResults =
    feed.status === "live" || feed.status === "cached" || isMock || cached !== null;
  const sharingSettings = feed.status === "live" || isMock ? onSharingSettings : undefined;
  const empty = showResults && visible.length === 0;
  const statusLabel = empty ? (normalized ? "No matches" : "No stations") : feedLabels[feed.status];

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
            gap: cached || sharingSettings ? spacing.space10 : spacing.space12,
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
            <Text style={[applyFont(theme.font.sectionTitle, theme.text), { flexShrink: 1 }]}>
              {sectionTitle}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: spacing.space5,
              }}
            >
              {!isMock && !bartProblem && <LiveIndicator />}
              <Text style={applyFont(theme.font.captionBold, theme.accentText)}>{statusLabel}</Text>
            </View>
          </View>

          {feed.status === "loading" && (
            <TransitLoadingSkeletons label="Loading arrivals" count={4} />
          )}
          {feed.status === "offline" && (
            <TransitOfflineCard subject="arrivals" onRetry={feed.onRetry} />
          )}
          {bartProblem && <BartDepartureProblemCard state={bartProblem} />}
          {cached && (
            <TransitUndergroundCard
              stationName={cached.stationName}
              detail="Arrival times may be out of date."
            />
          )}
          {sharingSettings && (
            <TransitSharingOffCard subject="arrivals" onSettings={sharingSettings} demo={isMock} />
          )}
          {empty && (
            <TransitEmptyCard
              title={normalized ? "No matching stations" : "No nearby stations"}
              detail={
                normalized
                  ? `No ${agencyName} stations match this search. Clear your search to start over.`
                  : `There are no ${agencyName} stations to display.`
              }
              action={
                normalized ? { label: "Clear search", onPress: () => setQuery("") } : undefined
              }
            />
          )}
          {showResults && !empty && (
            <>
              <View style={{ gap: spacing.space8 }}>
                {visible.map((station) => (
                  <StationCard
                    key={station.stationId}
                    name={station.name}
                    distance={station.distance}
                    arrivals={station.arrivals}
                    emptyMessage={station.emptyMessage}
                    onPress={() => onStationPress(station.stationId)}
                  />
                ))}
              </View>

              {feed.status !== "cached" && (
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
                        : isMock
                          ? "Demo estimates aren’t based on current service."
                          : "Live estimates refresh every 30 seconds."}
                    </Text>
                  </View>
                </HardShadow>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
