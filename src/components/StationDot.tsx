import Svg, { Circle } from "react-native-svg";

import { borderWidthHairline } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export function StationDot() {
  const { theme } = useTheme();

  return (
    <Svg width={10} height={10} viewBox="0 0 10 10" fill="none" testID="station-dot">
      <Circle
        cx={5}
        cy={5}
        r={4.5}
        fill={theme.card}
        stroke={theme.border}
        strokeWidth={borderWidthHairline}
      />
    </Svg>
  );
}
