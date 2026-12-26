import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { applyFont } from "@/components/applyFont";
import { ArrivalRow } from "@/components/ArrivalRow";
import { Banner } from "@/components/Banner";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { ScreenHeader } from "@/components/ScreenHeader";
import {
  BartDepartureProblemCard,
  TransitEmptyCard,
  TransitLoadingSkeletons,
} from "@/components/TransitState";
import { type DepartureDirection, type ServiceAlert } from "@/data/mock/types";
import { type BartDeparturesFeed } from "@/features/transit/useBartDepartures";
import { hardShadowOffset, primitives, spacing, type LineName } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type StationDeparture = {
  line: LineName;
  destination: string;
  eta: string;
};

export type StationDirectionGroup = {
  direction: DepartureDirection;
  platform: string;
  departures: StationDeparture[];
};

type StationDetailScreenProps = {
  areaLabel: string;
  name: string;
  distance: string;
  alert: ServiceAlert | null;
  groups: StationDirectionGroup[];
  bartFeed?: BartDeparturesFeed | null;
  mockEstimates?: boolean;
  emptyMessage?: string;
  onBack: () => void;
  onMapPress: () => void;
};

const directionLabel: Record<DepartureDirection, string> = {
  northbound: "Northbound",
  southbound: "Southbound",
};

export function StationDetailScreen({
  areaLabel,
  name,
  distance,
  alert,
  groups,
  bartFeed,
  mockEstimates,
  emptyMessage,
  onBack,
  onMapPress,
}: StationDetailScreenProps) {
  const { theme, mode } = useTheme();
  const [favorite, setFavorite] = useState(false);
  const quiet = mode === "dark" ? theme.accentText : theme.text;
  const distanceColor = mode === "dark" ? theme.textMuted : theme.text;

  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScreenHeader
        title="Station details"
        favorite={favorite}
        onBack={onBack}
        onFavorite={() => setFavorite((current) => !current)}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: hardShadowOffset }}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space12,
          }}
        >
          <Text style={applyFont(theme.font.captionBold, quiet)}>{areaLabel}</Text>
          <Text style={applyFont(theme.font.stationTitle, theme.text)}>{name}</Text>
          <Text style={applyFont(theme.font.bodyMedium, distanceColor)}>{distance}</Text>
          {(bartFeed?.status === "live" || mockEstimates) && (
            <Text style={applyFont(theme.font.captionBold, quiet)}>
              {mockEstimates ? "Mock departure estimates" : "Live BART departures"}
            </Text>
          )}
          {alert ? <Banner state="warning" title={alert.title} message={alert.message} /> : null}
          {bartFeed?.status === "loading" && (
            <TransitLoadingSkeletons label="Loading departures" count={2} />
          )}
          {(bartFeed?.status === "cached" || bartFeed?.status === "unavailable") && (
            <BartDepartureProblemCard state={bartFeed} />
          )}
          {emptyMessage && (
            <TransitEmptyCard
              title={emptyMessage}
              detail="Check again for updated departure estimates."
            />
          )}
          {groups.map((group) => (
            <Card
              key={`${group.direction}-${group.platform}`}
              style={{
                paddingHorizontal: spacing.space14,
                paddingVertical: spacing.space13,
                gap: spacing.space8,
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
                <Text style={applyFont(theme.font.directionTitle, theme.text)}>
                  {directionLabel[group.direction]}
                </Text>
                <Text style={applyFont(theme.font.captionBold, quiet)}>{group.platform}</Text>
              </View>
              {group.departures.map((departure, index) => (
                <View
                  key={`${departure.line}-${departure.destination}-${departure.eta}-${index}`}
                  style={{ gap: spacing.space8 }}
                >
                  <View style={{ height: 1, backgroundColor: theme.edge }} />
                  <ArrivalRow
                    line={departure.line}
                    destination={departure.destination}
                    eta={departure.eta}
                  />
                </View>
              ))}
            </Card>
          ))}
          <Button
            label={bartFeed ? "View map preview" : "View live map"}
            tone="ghost"
            fullWidth
            outlineColor={primitives.ink}
            onPress={onMapPress}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
