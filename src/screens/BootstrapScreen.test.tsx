import { render } from "@testing-library/react-native";

import { BootstrapScreen } from "@/screens/BootstrapScreen";
import { ThemeProvider } from "@/theme/useTheme";

describe("BootstrapScreen", () => {
  test("renders the app name", async () => {
    const { getByText } = await render(
      <ThemeProvider>
        <BootstrapScreen />
      </ThemeProvider>,
    );

    expect(getByText("Railmates")).toBeTruthy();
  });
});
