import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { AccessibilityInfo, Animated, Easing } from "react-native";

import { agencies } from "@/data/mock/agencies";
import { mapPlaces, mapStations, mapTrainMotion, mapTrains } from "@/data/mock/map";
import { findStation, trainSheet } from "@/data/mock/selectors";
import { friends } from "@/data/mock/social";
import { trains } from "@/data/mock/transit";
import { useSharingSettingsNotice } from "@/features/ride/useSharingSettingsNotice";
import { useTransitPreview } from "@/features/transit/useTransitPreview";
import { MapScreen } from "@/screens/MapScreen";

export default function MapRoute() {
  const router = useRouter();
  const feed = useTransitPreview();
  const onSharingSettings = useSharingSettingsNotice();
  const isLive = feed.status === "live";
  const [trainProgress] = useState(() => new Animated.Value(0));
  useFocusEffect(
    useCallback(() => {
      if (!isLive) return;
      let active = true;
      let preferenceChanged = false;
      trainProgress.setValue(0);
      const animation = Animated.timing(trainProgress, {
        ...mapTrainMotion,
        toValue: 1,
        easing: Easing.bezier(0.42, 0, 0.58, 1),
        useNativeDriver: false, // left/top are percentages of the map viewport.
        isInteraction: false,
      });

      function applyPreference(reduced: boolean) {
        if (reduced) {
          animation.stop();
          trainProgress.setValue(0);
        } else {
          animation.start();
        }
      }

      const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", (reduced) => {
        if (active) {
          preferenceChanged = true;
          applyPreference(reduced);
        }
      });
      void AccessibilityInfo.isReduceMotionEnabled()
        .then((reduced) => {
          if (active && !preferenceChanged) applyPreference(reduced);
        })
        .catch(() => {
          // Keep the mock markers stationary when the preference is unavailable.
        });

      return () => {
        active = false;
        subscription?.remove();
        animation.stop();
      };
    }, [isLive, trainProgress]),
  );

  const params = useLocalSearchParams<{ trainId?: string; focus?: string }>();
  const requestedTrainId = Array.isArray(params.trainId) ? params.trainId[0] : params.trainId;
  const focus = Array.isArray(params.focus) ? params.focus[0] : params.focus;
  const [pickedTrainId, setPickedTrainId] = useState<string | null>(null);
  const [closedFocus, setClosedFocus] = useState<string | null>(null);
  const selectedTrainId =
    focus && focus !== closedFocus ? (requestedTrainId ?? null) : pickedTrainId;
  const agencyName = agencies.find((agency) => agency.agencyId === "bart")?.name ?? "BART";
  const stations = mapStations.flatMap((marker) => {
    const station = findStation({ agencyId: "bart", stationId: marker.stationId });
    return station ? [{ ...marker, name: station.name }] : [];
  });
  const trainMarkers = mapTrains.flatMap((marker) => {
    const train = trains.find((item) => item.trainId === marker.trainId);
    if (!train) {
      return [];
    }
    const rider = train.riderUserId
      ? friends.find((friend) => friend.userId === train.riderUserId)
      : undefined;
    return [
      {
        trainId: train.trainId,
        line: train.lineId,
        label: train.title,
        initials: rider?.initials ?? null,
        x: marker.x,
        y: marker.y,
        motionTarget: marker.motionTarget,
      },
    ];
  });
  const selected = selectedTrainId ? trainSheet(selectedTrainId) : undefined;

  return (
    <MapScreen
      agencyName={agencyName}
      places={[...mapPlaces]}
      stations={stations}
      trains={trainMarkers}
      feed={feed}
      trainProgress={trainProgress}
      sheet={
        selected
          ? { title: selected.title, riderStatus: selected.riderStatus, stops: selected.stops }
          : null
      }
      onSharingSettings={onSharingSettings}
      onAgencyPress={() => router.push("/transit-agencies")}
      onTrainPress={(trainId) => {
        setClosedFocus(focus ?? null);
        setPickedTrainId(trainId);
      }}
      onRecenter={() => {
        // The illustrated map has no camera. Recenter exits the simulated empty area.
        if (feed.status === "empty") {
          setClosedFocus(focus ?? null);
          setPickedTrainId(null);
          router.setParams({ preview: undefined });
        }
      }}
      onCloseSheet={() => {
        setClosedFocus(focus ?? null);
        setPickedTrainId(null);
      }}
      onRiderPress={
        selected?.hasRider
          ? () => {
              router.navigate("/friends");
            }
          : undefined
      }
    />
  );
}
