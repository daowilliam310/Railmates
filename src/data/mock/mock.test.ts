import { initialsFrom } from "@/data/mock/accounts";
import { friends } from "@/data/mock/social";
import {
  arrivalsForStation,
  departuresForStation,
  findStation,
  friendDetail,
  trainSheet,
  nearbyStations,
  friendStatus,
  leaderboardView,
  stationKey,
} from "@/data/mock/selectors";
import { mapStations } from "@/data/mock/map";
import { arrivals, stations, trains, transitLines } from "@/data/mock/transit";
import { agencies } from "@/data/mock/agencies";
import { type StationRef } from "@/data/mock/types";

describe("mock transit data", () => {
  test("keeps agencyId on every transit record", () => {
    const records = [...agencies, ...stations, ...transitLines, ...arrivals, ...trains];
    expect(records.every((record) => record.agencyId.length > 0)).toBe(true);
  });

  test("treats the same station id as different stations across agencies", () => {
    const bart: StationRef = { agencyId: "bart", stationId: "MCAR" };
    const mbta: StationRef = { agencyId: "mbta", stationId: "MCAR" };

    expect(stationKey(bart)).not.toBe(stationKey(mbta));
    expect(findStation(bart)?.name).toBe("MacArthur");
    expect(findStation(mbta)?.name).toBe("Fixture station");
  });

  test("places the map stations on the BART fixture", () => {
    const names = mapStations.map(
      (marker) => findStation({ agencyId: "bart", stationId: marker.stationId })?.name,
    );
    expect(names).toEqual([
      "Richmond",
      "Downtown Berkeley",
      "MacArthur",
      "19th St Oakland",
      "West Oakland",
      "Embarcadero",
      "Daly City",
    ]);
    expect(trains.map((train) => train.trainId)).toEqual([
      "bart-red-richmond",
      "bart-blue-dublin",
      "bart-yellow-antioch",
    ]);
  });

  test("describes the selected train without coordinates", () => {
    expect(trainSheet("bart-red-richmond")).toEqual({
      trainId: "bart-red-richmond",
      title: "Red Line to Richmond",
      riderStatus: "Jamie Lee is riding this train",
      hasRider: true,
      stops: [
        { name: "MacArthur", eta: "2 min" },
        { name: "Ashby", eta: "6 min" },
        { name: "Downtown Berkeley", eta: "9 min" },
      ],
    });
    expect(trainSheet("bart-blue-dublin")?.riderStatus).toBe("No friends on this train");
    expect(trainSheet("bart-yellow-antioch")?.stops.map((stop) => stop.name)).toEqual([
      "16th St Mission",
      "Civic Center",
      "Powell St",
    ]);
  });

  test("lists the Arrivals stations nearest first", () => {
    expect(nearbyStations("bart").map((station) => station.name)).toEqual([
      "MacArthur",
      "19th St Oakland",
      "12th St / Oakland City Center",
      "West Oakland",
    ]);
    expect(nearbyStations("mbta")).toEqual([]);
  });

  test("joins MacArthur arrivals to the BART station", () => {
    const arrivalsAtMacArthur = arrivalsForStation({ agencyId: "bart", stationId: "MCAR" });
    expect(arrivalsAtMacArthur.map((arrival) => arrival.destination)).toEqual([
      "Richmond",
      "Berryessa",
      "Antioch",
    ]);
    expect(arrivals.every((arrival) => findStation(arrival))).toBe(true);
    expect(findStation({ agencyId: "bart", stationId: "MCAR" })?.address).toBe("555 40th Street");
  });

  test("groups MacArthur departures by direction without changing the Arrivals card", () => {
    const groups = departuresForStation({ agencyId: "bart", stationId: "MCAR" });
    expect(groups.map((group) => group.direction)).toEqual(["northbound", "southbound"]);
    expect(groups[0]?.platform).toBe("Platform 1");
    expect(groups[0]?.arrivals.map((arrival) => arrival.minutes)).toEqual([4, 9, 19]);
    expect(groups[1]?.arrivals.map((arrival) => arrival.destination)).toEqual([
      "Berryessa",
      "SFO Airport",
      "Millbrae",
    ]);
  });

  test("describes a shared ride without coordinates", () => {
    const jamie = friends.find((friend) => friend.userId === "user-jamie");
    const maya = friends.find((friend) => friend.userId === "user-maya");
    const jordan = friends.find((friend) => friend.userId === "user-jordan");
    expect(jamie).toBeDefined();
    expect(maya).toBeDefined();
    expect(jordan).toBeDefined();
    if (!jamie || !maya || !jordan) {
      return;
    }
    expect(friendStatus(jamie)).toBe("Red Line · next stop MacArthur");
    expect(friendStatus(maya)).toBe("At Embarcadero");
    expect(friendStatus(jordan)).toBe("Not riding");
    expect(Object.keys(jamie)).not.toContain("latitude");
    expect(friendDetail("user-jamie")).toMatchObject({
      headline: "Riding now · Red Line",
      train: {
        trainId: "bart-red-richmond",
        destination: "Toward Richmond",
        stopName: "MacArthur",
        eta: "2 min",
      },
      recentStations: ["MacArthur", "19th St Oakland", "Embarcadero"],
    });
  });

  test("ranks friends for the selected metric and period", () => {
    expect(leaderboardView("stations", "weekly").rows.map((row) => row.value)).toEqual([
      "31 stations",
      "27 stations",
      "23 stations",
      "18 stations",
    ]);
    expect(leaderboardView("distance", "allTime").rows[0]?.value).toBe("1,540 mi");
    expect(leaderboardView("rideTime", "weekly").description).toBe(
      "Friends ranked by time spent aboard BART trains.",
    );
  });
});

describe("initialsFrom", () => {
  test("uses the first letter of the first two words", () => {
    expect(initialsFrom("Jamie Lee")).toBe("JL");
    expect(initialsFrom("   ")).toBe("?");
  });
});
