import { render } from "@testing-library/react-native";
import { Platform, StyleSheet, Text } from "react-native";

import { HardShadow } from "@/components/HardShadow";
import { primitives } from "@/theme/theme";

describe("HardShadow", () => {
  const originalOS = Platform.OS;

  afterEach(() => {
    Platform.OS = originalOS;
  });

  test("uses native shadow props off Android", async () => {
    Platform.OS = "ios";
    const { getByTestId, getByText } = await render(
      <HardShadow color={primitives.ink}>
        <Text>Card</Text>
      </HardShadow>,
    );

    expect(getByText("Card")).toBeTruthy();
    expect(StyleSheet.flatten(getByTestId("hard-shadow").props.style)).toMatchObject({
      shadowColor: primitives.ink,
      shadowOpacity: 1,
      shadowRadius: 0,
      elevation: 0,
      shadowOffset: { width: 3, height: 3 },
    });
  });

  test("draws an offset view on Android", async () => {
    Platform.OS = "android";
    const { getByTestId } = await render(
      <HardShadow color={primitives.cream} borderRadius={16}>
        <Text>Card</Text>
      </HardShadow>,
    );

    expect(StyleSheet.flatten(getByTestId("hard-shadow-offset").props.style)).toMatchObject({
      backgroundColor: primitives.cream,
      top: 3,
      left: 3,
      borderRadius: 16,
    });
    expect(StyleSheet.flatten(getByTestId("hard-shadow").props.style)).toMatchObject({
      paddingRight: 3,
      paddingBottom: 3,
    });
  });
});
