import { StyleSheet } from "react-native";
import Svg, { G, Path, Rect } from "react-native-svg";

import { mapFrame } from "@/data/mock/map";
import { useTheme } from "@/theme/useTheme";

const landPath =
  "M 390 0 L 211 0 L 184 54 L 163 111 L 138 152 L 143 195 L 192 229 L 188 272 L 216 348 L 240 386 L 257 457 L 292 492 L 343 604 L 390 604 L 390 0 Z M 0 222 L 31 260 L 36 294 L 70 339 L 96 363 L 135 383 L 157 432 L 151 476 L 188 528 L 214 604 L 0 604 L 0 222 Z";

const parkPath =
  "M 302 0 L 390 0 L 390 242 L 350 200 L 325 105 L 281 59 L 302 0 Z M 0 474 L 61 491 L 89 515 L 127 528 L 174 604 L 0 604 L 0 474 Z M 312 391 L 358 362 L 390 384 L 390 511 L 341 485 L 312 391 Z";

const routes = [
  {
    line: "red",
    x: 49,
    y: 86,
    d: "M 173 0 L 197 77 L 213 169 L 187 208 L 128 253 L 67 296 L 6 373 L 0 434",
  },
  {
    line: "orange",
    x: 227,
    y: 83,
    d: "M 0 0 L 24 79 L 40 172 L 18 213 L 58 237 L 82 309 L 132 424",
  },
  {
    line: "yellow",
    x: 54,
    y: 188,
    d: "M 336 0 L 272 24 L 241 42 L 216 69 L 184 112 L 124 157 L 63 199 L 5 274 L 0 335",
  },
  {
    line: "blue",
    x: 59,
    y: 298,
    d: "M 331 103 L 277 59 L 246 43 L 188 0 L 178 7 L 120 52 L 60 95 L 4 166 L 0 227",
  },
  {
    line: "green",
    x: 63,
    y: 304,
    d: "M 301 206 L 271 135 L 247 82 L 225 20 L 182 0 L 116 52 L 60 92 L 3 162 L 0 224",
  },
] as const;

/** Illustrated Bay Area basemap. Not a live tile service. */
export function BayAreaMap({ dimmed = false }: { dimmed?: boolean }) {
  const { theme } = useTheme();

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${mapFrame.width} ${mapFrame.height}`}
      preserveAspectRatio="none"
      style={StyleSheet.absoluteFill}
    >
      <Rect width={mapFrame.width} height={mapFrame.height} fill={theme.map.water} />
      <G opacity={dimmed ? 0.36 : 1}>
        <Path d={landPath} fill={theme.map.land} />
        <Path d={parkPath} fill={theme.map.park} />
        {routes.map((route) => (
          <G key={route.line} transform={`translate(${route.x} ${route.y})`}>
            <Path
              d={route.d}
              fill="none"
              stroke={theme.map.routes[route.line]}
              strokeWidth={theme.map.routeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </G>
        ))}
      </G>
    </Svg>
  );
}
