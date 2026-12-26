import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AgencyTrainIcon, LiveIndicator, ThreeStopsMotif } from "@/components/ArrivalsArt";
import { applyFont } from "@/components/applyFont";
import { BayAreaMap } from "@/components/BayAreaMap";
import { BottomSheet, type SheetStop } from "@/components/BottomSheet";
import { HardShadow } from "@/components/HardShadow";
import { LocateIcon, TrainIcon } from "@/components/icons";
import { IconButton } from "@/components/IconButton";
import { StationDot } from "@/components/StationDot";
import {
  TransitEmptyCard,
  TransitLoadingSkeletons,
  TransitOfflineCard,
  TransitSharingOffCard,
  TransitUndergroundCard,
} from "@/components/TransitState";
import { mapFrame, mapLastKnownPosition } from "@/data/mock/map";
import { type TransitFeedState } from "@/features/transit/useTransitPreview";
import {
  borderWidth,
  borderWidthEmphasis,
  primitives,
  radius,
  spacing,
  type LineName,
} from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type MapStationMarker = {
  stationId: string;
  name: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
};

export type MapTrainMarker = {
  trainId: string;
  line: LineName;
  label: string;
  initials: string | null;
  x: number;
  y: number;
  motionTarget?: { x: number; y: number };
};

export type MapPlace = {
  name: string;
  x: number;
  y: number;
};

export type MapTrainSheet = {
  title: string;
  riderStatus: string;
  stops: SheetStop[];
};

type MapScreenProps = {
  agencyName: string;
  places: MapPlace[];
  stations: MapStationMarker[];
  trains: MapTrainMarker[];
  feed?: TransitFeedState;
  trainProgress?: Animated.Value;
  sheet: MapTrainSheet | null;
  onSharingSettings?: () => void;
  onAgencyPress: () => void;
  onTrainPress: (trainId: string) => void;
  onRecenter: () => void;
  onCloseSheet: () => void;
  onRiderPress?: () => void;
};

function at(x: number, y: number) {
  return {
    position: "absolute" as const,
    left: `${(x / mapFrame.width) * 100}%`,
    top: `${(y / mapFrame.height) * 100}%`,
  };
}

const AnimatedTrainButton = Animated.createAnimatedComponent(Pressable);

function trainPosition(train: MapTrainMarker, progress?: Animated.Value) {
  const start = at(train.x, train.y);
  if (!progress || !train.motionTarget) return start;

  const end = at(train.motionTarget.x, train.motionTarget.y);
  return {
    ...start,
    left: progress.interpolate({ inputRange: [0, 1], outputRange: [start.left, end.left] }),
    top: progress.interpolate({ inputRange: [0, 1], outputRange: [start.top, end.top] }),
  };
}

export function MapScreen({
  agencyName,
  places,
  stations,
  trains,
  feed = { status: "live" },
  trainProgress,
  sheet,
  onSharingSettings,
  onAgencyPress,
  onTrainPress,
  onRecenter,
  onCloseSheet,
  onRiderPress,
}: MapScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;
  const live = feed.status === "live" && trains.length > 0;
  const sharingSettings = live ? onSharingSettings : undefined;
  const empty = feed.status === "empty" || (feed.status === "live" && !live);
  const underground = feed.status === "underground";

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.bg }}>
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
          <Text style={applyFont(theme.font.screenTitle, theme.text)}>Live map</Text>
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
            style={{ position: "absolute", left: 152, top: 14 }}
            testID="map-motif"
          >
            <ThreeStopsMotif />
          </View>
        </View>
        <Text style={applyFont(theme.font.bodyMedium, quiet)}>
          See trains and friends across the network.
        </Text>
      </View>

      <View style={{ flex: 1, backgroundColor: theme.map.water }}>
        <BayAreaMap dimmed={feed.status === "loading" || feed.status === "offline"} />
        <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
          {places.map((place) => (
            <Text
              key={place.name}
              style={[applyFont(theme.font.mapLabel, quiet), at(place.x, place.y)]}
            >
              {place.name}
            </Text>
          ))}
          {stations.map((station) => (
            <View key={station.stationId} pointerEvents="none" style={StyleSheet.absoluteFill}>
              <View style={at(station.x, station.y)}>
                <StationDot />
              </View>
              <View
                style={[
                  at(station.labelX, station.labelY),
                  {
                    alignSelf: "flex-start",
                    paddingHorizontal: spacing.space5,
                    paddingVertical: spacing.space3,
                    borderRadius: radius.pill,
                    borderWidth,
                    borderColor: theme.border,
                    backgroundColor: theme.card,
                  },
                ]}
              >
                <Text style={applyFont(theme.font.mapLabel, theme.text)}>{station.name}</Text>
              </View>
            </View>
          ))}
          {(live ? trains : []).map((train) => (
            <AnimatedTrainButton
              key={train.trainId}
              accessibilityRole="button"
              accessibilityLabel={
                train.initials ? `${train.label}, ${train.initials}` : train.label
              }
              onPress={() => onTrainPress(train.trainId)}
              style={trainPosition(train, trainProgress)}
            >
              <HardShadow color={theme.border}>
                <View
                  style={{
                    height: 44,
                    minWidth: 44,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: spacing.space4,
                    paddingHorizontal: train.initials ? spacing.space8 : 0,
                    backgroundColor: theme.lineSurface[train.line],
                    borderColor: theme.border,
                    borderWidth: borderWidthEmphasis,
                    borderRadius: radius.card,
                  }}
                >
                  <TrainIcon color={theme.text} />
                  {train.initials ? (
                    <View
                      style={{
                        width: 25,
                        height: 25,
                        borderRadius: radius.pill,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: primitives.fixedTint,
                        borderColor: theme.border,
                        borderWidth,
                      }}
                    >
                      <Text style={applyFont(theme.font.mapLabel, primitives.ink)}>
                        {train.initials}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </HardShadow>
            </AnimatedTrainButton>
          ))}
          {live && !sharingSettings && (
            <>
              <View pointerEvents="none" style={at(16, 12)}>
                <HardShadow color={theme.border} borderRadius={radius.pill}>
                  <View
                    style={{
                      height: 35,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: spacing.space6,
                      paddingHorizontal: spacing.space10,
                      backgroundColor: theme.card,
                      borderColor: theme.border,
                      borderWidth,
                      borderRadius: radius.pill,
                    }}
                  >
                    <LiveIndicator />
                    <Text style={applyFont(theme.font.captionBold, theme.text)}>Live trains</Text>
                  </View>
                </HardShadow>
              </View>
              <View pointerEvents="none" style={at(16, 554)}>
                <HardShadow color={theme.border} borderRadius={radius.pill}>
                  <View
                    style={{
                      height: 44,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: spacing.space7,
                      paddingHorizontal: spacing.space10,
                      backgroundColor: theme.card,
                      borderColor: theme.border,
                      borderWidth,
                      borderRadius: radius.pill,
                    }}
                  >
                    <TrainIcon color={theme.accent} />
                    <Text style={applyFont(theme.font.captionBold, theme.text)}>
                      Tap a train for stops and ETA
                    </Text>
                  </View>
                </HardShadow>
              </View>
            </>
          )}
          {underground && (
            <View pointerEvents="none" style={at(mapLastKnownPosition.x, mapLastKnownPosition.y)}>
              <HardShadow color={theme.border} borderRadius={radius.pill}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: spacing.space5,
                    paddingVertical: spacing.space4,
                    paddingHorizontal: spacing.space7,
                    backgroundColor: theme.tint,
                    borderColor: theme.border,
                    borderWidth,
                    borderRadius: radius.pill,
                  }}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: radius.pill,
                      backgroundColor: theme.card,
                    }}
                  >
                    <LocateIcon color={theme.accent} />
                  </View>
                  <Text style={applyFont(theme.font.captionBold, theme.accentText)}>
                    Last known
                  </Text>
                </View>
              </HardShadow>
            </View>
          )}
          {(live || underground) && (
            <View style={at(330, 550)}>
              <IconButton label="Recenter map" background="card" onPress={onRecenter}>
                <LocateIcon color={theme.accent} />
              </IconButton>
            </View>
          )}
        </View>
        {(underground || feed.status === "loading" || sharingSettings) && (
          <View
            style={{
              position: "absolute",
              top: spacing.space16,
              left: spacing.space16,
              right: spacing.space16,
            }}
          >
            {sharingSettings ? (
              <TransitSharingOffCard subject="trains" onSettings={sharingSettings} />
            ) : underground ? (
              <TransitUndergroundCard
                stationName={feed.stationName}
                detail="Train markers aren’t updating."
              />
            ) : (
              <TransitLoadingSkeletons label="Loading map" count={1} />
            )}
          </View>
        )}
        {(feed.status === "offline" || empty) && (
          <ScrollView
            style={{ position: "absolute", top: "28%", left: 0, right: 0, bottom: 0 }}
            contentContainerStyle={{
              paddingHorizontal: spacing.space16,
              paddingBottom: spacing.space8,
            }}
          >
            {feed.status === "offline" ? (
              <TransitOfflineCard subject="train positions" onRetry={feed.onRetry} />
            ) : (
              <TransitEmptyCard
                title="No trains in this area"
                detail={`No trains are visible in this area. Recenter to the ${agencyName} network.`}
                action={{ label: "Recenter map", onPress: onRecenter }}
              />
            )}
          </ScrollView>
        )}
      </View>
      {live && sheet ? (
        <View style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
          <BottomSheet
            title={sheet.title}
            riderStatus={sheet.riderStatus}
            stops={sheet.stops}
            onClose={onCloseSheet}
            onRiderPress={onRiderPress}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
}
