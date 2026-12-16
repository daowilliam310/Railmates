import { parseThemePreference, resolveThemeMode } from "@/theme/themePreference";

describe("theme preference", () => {
  test("ignores unknown stored values", () => {
    expect(parseThemePreference(null)).toBe("system");
    expect(parseThemePreference("sepia")).toBe("system");
    expect(parseThemePreference("dark")).toBe("dark");
  });

  test("a user override wins over the system scheme", () => {
    expect(resolveThemeMode("dark", "light")).toBe("dark");
    expect(resolveThemeMode("light", "dark")).toBe("light");
    expect(resolveThemeMode("system", "dark")).toBe("dark");
    expect(resolveThemeMode("system", null)).toBe("light");
  });
});
