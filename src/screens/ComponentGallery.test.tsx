import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render } from "@testing-library/react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ComponentGallery } from "@/screens/ComponentGallery";
import { ThemeProvider } from "@/theme/useTheme";

describe("ComponentGallery", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("renders the catalog and switches to dark", async () => {
    const { getByText, getAllByText, findByText } = await render(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 0, left: 0, right: 0, bottom: 0 },
        }}
      >
        <ThemeProvider>
          <ComponentGallery />
        </ThemeProvider>
      </SafeAreaProvider>,
    );

    expect(getByText("Component gallery")).toBeTruthy();
    expect(getAllByText("MacArthur").length).toBeGreaterThan(0);
    expect(getByText("light")).toBeTruthy();

    fireEvent.press(getByText("Dark"));
    expect(await findByText("dark")).toBeTruthy();
    expect(getByText("Showing the last known BART status.")).toBeTruthy();
  }, 20000);
});
