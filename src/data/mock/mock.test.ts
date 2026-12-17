import { initialsFrom } from "@/data/mock/accounts";
import { friends } from "@/data/mock/social";
import {
  arrivalsForStation,
  departuresForStation,
  findStation,
  nearbyStations,
  friendStatus,
  leaderboardFor,
  stationKey,
} from "@/data/mock/selectors";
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
    const sam = friends.find((friend) => friend.userId === "user-sam");
    expect(jamie).toBeDefined();
    expect(sam).toBeDefined();
    if (!jamie || !sam) {
      return;
    }
    expect(friendStatus(jamie)).toBe("Red Line · next stop MacArthur");
    expect(Object.keys(jamie)).not.toContain("latitude");
    expect(friendStatus(sam)).toBe("Not sharing");
  });

  test("ranks the BART leaderboard by unique stations", () => {
    expect(leaderboardFor("bart").map((entry) => entry.uniqueStations)).toEqual([31, 18]);
  });
});

describe("initialsFrom", () => {
  test("uses the first letter of the first two words", () => {
    expect(initialsFrom("Jamie Lee")).toBe("JL");
    expect(initialsFrom("   ")).toBe("?");
  });
});
