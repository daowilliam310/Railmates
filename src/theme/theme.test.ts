import { dark, hardShadow, light, primitives, themeKeysMatch } from "@/theme/theme";

describe("theme", () => {
  test("light and dark expose the same keys", () => {
    expect(themeKeysMatch).toBe(true);
    expect(Object.keys(light).sort()).toEqual(Object.keys(dark).sort());
    expect(Object.keys(light.map).sort()).toEqual(Object.keys(dark.map).sort());
    expect(light.lines).toBe(dark.lines);
  });

  test("dark border and hard shadow use cream", () => {
    expect(dark.border).toBe(primitives.cream);
    expect(hardShadow(dark.border)).toEqual({
      shadowColor: "#FFF8EC",
      shadowOffset: { width: 3, height: 3 },
      shadowOpacity: 1,
      shadowRadius: 0,
      elevation: 0,
    });
  });

  test("map route width is 5 in both modes", () => {
    expect(light.map.routeWidth).toBe(5);
    expect(dark.map.routeWidth).toBe(5);
    expect(Object.keys(light.map.routes).sort()).toEqual(Object.keys(dark.map.routes).sort());
    expect(light.map.routes.red).toBe(light.lines.red);
    expect(dark.map.routes.red).toBe("#FFA4B0");
    expect(dark.map.land).toBe("#41454A");
  });

  test("component surfaces keep matching keys and mode-specific fills", () => {
    expect(Object.keys(light.lineSurface).sort()).toEqual(Object.keys(dark.lineSurface).sort());
    expect(light.lineSurface.red).toBe("#FFE1E6");
    expect(dark.lineSurface.blue).toBe("#39536A");
    expect(light.borderWidthEmphasis).toBe(3);
    expect(dark.borderWidthHairline).toBe(1);
    expect(dark.soft).toBe("#415165");
    expect(dark.accentText).toBe("#B8F4E4");
  });
});
