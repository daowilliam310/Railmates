import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AgencyTrainIcon, LiveIndicator, ThreeStopsMotif } from "@/components/ArrivalsArt";
import { applyFont } from "@/components/applyFont";
import { BayAreaMap } from "@/components/BayAreaMap";
import { BottomSheet, type SheetStop } from "@/components/BottomSheet";
import { HardShadow } from "@/components/HardShadow";
import { LocateIcon, TrainIcon } from "@/components/icons";
import { IconButton } from "@/components/IconButton";
import { StationDot } from "@/components/StationDot";
import { mapFrame } from "@/data/mock/map";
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
  sheet: MapTrainSheet | null;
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

export function MapScreen({
  agencyName,
  places,
  stations,
  trains,
  sheet,
  onAgencyPress,
  onTrainPress,
  onRecenter,
  onCloseSheet,
  onRiderPress,
}: MapScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;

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
        <BayAreaMap />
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
          {trains.map((train) => (
            <Pressable
              key={train.trainId}
              accessibilityRole="button"
              accessibilityLabel={
                train.initials ? `${train.label}, ${train.initials}` : train.label
              }
              onPress={() => onTrainPress(train.trainId)}
              style={at(train.x, train.y)}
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
            </Pressable>
          ))}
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
          <View style={at(330, 550)}>
            <IconButton label="Recenter map" background="card" onPress={onRecenter}>
              <LocateIcon color={theme.accent} />
            </IconButton>
          </View>
        </View>
      </View>
      {sheet ? (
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
