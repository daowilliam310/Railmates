import { locationDisclosure } from "@/lib/locationDisclosure";

describe("locationDisclosure", () => {
  test("explains when-in-use and background location without sharing exact coordinates", () => {
    expect(locationDisclosure.whenInUse).toMatch(/while you are using the app/i);
    expect(locationDisclosure.background).toMatch(/background/i);
    expect(locationDisclosure.background).toMatch(/exact location is not shared/i);
  });
});
