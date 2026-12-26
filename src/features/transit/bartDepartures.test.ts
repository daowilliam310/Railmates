import {
  bartSnapshotAge,
  fetchBartDepartures,
  formatBartEta,
  parseBartDepartures,
} from "@/features/transit/bartDepartures";

const estimate = {
  minutes: "8",
  platform: "3",
  direction: "North",
  color: "RED",
  cancelflag: "0",
};

function response(station: unknown[], time = "12:04:59 PM PST") {
  return { root: { date: "12/26/2026", time, station } };
}

describe("BART departure feed", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("normalizes station, route, direction, platform and sorts departing trains first", () => {
    const snapshot = parseBartDepartures(
      response([
        {
          abbr: "mcar",
          etd: [
            {
              destination: "Richmond",
              estimate: [
                estimate,
                { ...estimate, minutes: "Leaving" },
                { ...estimate, minutes: "1", cancelflag: "1" },
                { ...estimate, minutes: "Invalid" },
              ],
            },
            {
              destination: "SFO",
              estimate: [
                { ...estimate, minutes: "3", color: "YELLOW", direction: "South", platform: "1" },
              ],
            },
          ],
        },
        { abbr: "WOAK", etd: "" },
        { abbr: "19TH" },
      ]),
    );

    expect(snapshot.updatedAt).toBe(Date.UTC(2026, 11, 26, 20, 4, 59));
    const departures = snapshot.byStation.get("MCAR");
    expect(departures).toEqual([
      {
        destination: "Richmond",
        minutes: "Leaving",
        direction: "northbound",
        platform: "3",
        line: "red",
      },
      { destination: "SFO", minutes: 3, direction: "southbound", platform: "1", line: "yellow" },
      { destination: "Richmond", minutes: 8, direction: "northbound", platform: "3", line: "red" },
    ]);
    expect(departures?.map(({ minutes }) => formatBartEta(minutes))).toEqual([
      "Leaving",
      "3 min",
      "8 min",
    ]);
    expect(snapshot.byStation.get("WOAK")).toEqual([]);
    expect(snapshot.byStation.get("19TH")).toEqual([]);
    expect(snapshot.byStation.get("12TH")).toBeUndefined();
  });

  test("handles the Pacific daylight offset and rejects malformed snapshots", () => {
    expect(parseBartDepartures(response([{ abbr: "MCAR" }], "12:04:59 AM PDT")).updatedAt).toBe(
      Date.UTC(2026, 11, 26, 7, 4, 59),
    );
    expect(() => parseBartDepartures(response([{ abbr: "MCAR" }], "bad timestamp"))).toThrow();
    expect(() => parseBartDepartures(response([]))).toThrow();
    expect(() => parseBartDepartures({ root: { message: "Invalid key" } })).toThrow();
  });

  test("classifies snapshot age so old ETDs aren't presented as live", () => {
    const now = 1_000_000;
    expect(bartSnapshotAge(now - 30_000, now)).toBe("fresh");
    expect(bartSnapshotAge(now - 120_000, now)).toBe("stale");
    expect(bartSnapshotAge(now - 301_000, now)).toBe("expired");
    expect(bartSnapshotAge(now + 61_000, now)).toBe("expired");
  });

  test("makes one all-stations request and rejects HTTP failures", async () => {
    const fetch = jest
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce({
        ok: true,
        json: async () => response([{ abbr: "MCAR" }]),
      } as Response)
      .mockResolvedValueOnce({ ok: false, status: 503 } as Response);

    await expect(fetchBartDepartures("test+key")).resolves.toMatchObject({
      byStation: new Map([["MCAR", []]]),
    });
    expect(fetch).toHaveBeenCalledWith(
      "https://api.bart.gov/api/etd.aspx?cmd=etd&orig=ALL&json=y&key=test%2Bkey",
      expect.objectContaining({ signal: expect.anything() }),
    );
    await expect(fetchBartDepartures("test+key")).rejects.toThrow("503");
  });
});
