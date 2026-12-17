import { SvgXml } from "react-native-svg";

import {
  agencyTrainSvg,
  liveIndicatorSvg,
  refreshClockSvg,
  searchDarkSvg,
  searchSvg,
  threeStopsSvg,
} from "@/components/arrivalsSvg";
import { type ThemeMode } from "@/theme/theme";

/** 43×18 three-stop motif beside the Arrivals title. Same art in light and dark. */
export function ThreeStopsMotif() {
  return <SvgXml xml={threeStopsSvg} width={43} height={18} />;
}

/** 21×21 search icon. Light and dark keep the downloaded stroke colors. */
export function SearchIcon({ mode }: { mode: ThemeMode }) {
  return <SvgXml xml={mode === "dark" ? searchDarkSvg : searchSvg} width={21} height={21} />;
}

/** 8×8 live-status dot. */
export function LiveIndicator() {
  return <SvgXml xml={liveIndicatorSvg} width={8} height={8} />;
}

/** 21×21 teal train on the agency selector. */
export function AgencyTrainIcon() {
  return <SvgXml xml={agencyTrainSvg} width={21} height={21} />;
}

/** 21×21 teal clock on the refresh note. */
export function RefreshClockIcon() {
  return <SvgXml xml={refreshClockSvg} width={21} height={21} />;
}
