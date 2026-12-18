import { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";

import { agencies } from "@/data/mock/agencies";
import { mapPlaces, mapStations, mapTrains } from "@/data/mock/map";
import { findStation, trainSheet } from "@/data/mock/selectors";
import { friends } from "@/data/mock/social";
import { trains } from "@/data/mock/transit";
import { MapScreen } from "@/screens/MapScreen";

export default function MapRoute() {
  const router = useRouter();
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
      sheet={
        selected
          ? { title: selected.title, riderStatus: selected.riderStatus, stops: selected.stops }
          : null
      }
      onAgencyPress={() => {
        // TODO: Transit agencies. Only the BART fixture is enabled.
      }}
      onTrainPress={(trainId) => {
        setClosedFocus(focus ?? null);
        setPickedTrainId(trainId);
      }}
      onRecenter={() => {
        // The illustrated map has no camera to recenter.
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
