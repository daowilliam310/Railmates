import Svg, { Path } from "react-native-svg";

import { primitives } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export function FriendPin() {
  const { theme } = useTheme();

  return (
    <Svg width={34} height={41} viewBox="0 0 34 41" fill="none" testID="friend-pin">
      <Path
        d="M17 38C13 32 3 22 3 16C3 14.1615 3.36212 12.341 4.06569 10.6424C4.76925 8.94387 5.80048 7.40052 7.1005 6.1005C8.40053 4.80048 9.94387 3.76925 11.6424 3.06569C13.341 2.36212 15.1615 2 17 2C18.8385 2 20.659 2.36212 22.3576 3.06569C24.0561 3.76925 25.5995 4.80048 26.8995 6.1005C28.1995 7.40052 29.2307 8.94387 29.9343 10.6424C30.6379 12.341 31 14.1615 31 16C31 22 21 32 17 38Z"
        fill={theme.accent}
        stroke={theme.border}
        strokeWidth={2.5}
      />
      <Path
        d="M17 21C19.7614 21 22 18.7614 22 16C22 13.2386 19.7614 11 17 11C14.2386 11 12 13.2386 12 16C12 18.7614 14.2386 21 17 21Z"
        fill={primitives.cream}
        stroke={theme.border}
        strokeWidth={2.5}
      />
    </Svg>
  );
}
