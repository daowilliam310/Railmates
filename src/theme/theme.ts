/**
 * Semantic Railmates theme.
 * Light and dark share every key. Primitives and BART line colors do not change by mode.
 * Dark border and hard-shadow ink are cream so strokes stay visible on dark surfaces.
 */

export const primitives = {
  cream: "#FFF8EC",
  white: "#FFFFFF",
  ink: "#1F2A37",
  teal: "#2FA58F",
  orange: "#F26B3A",
  darkSurface: "#222D3A",
  darkRaisedSurface: "#364455",
  fixedTint: "#DAF2E9",
} as const;

/** BART line colors. Same in light and dark; light-mode hexes kept. */
export const lines = {
  red: "#B12645",
  orange: "#9A411D",
  yellow: "#785800",
  green: "#246345",
  blue: "#225C91",
} as const;

export const spacing = {
  space2: 2,
  space3: 3,
  space4: 4,
  space5: 5,
  space6: 6,
  space7: 7,
  space8: 8,
  space9: 9,
  space10: 10,
  space11: 11,
  space12: 12,
  space13: 13,
  space14: 14,
  space16: 16,
  space17: 17,
  space24: 24,
  space32: 32,
} as const;

export const radius = {
  handle: 4,
  card: 16,
  avatar: 24,
  pill: 999,
} as const;

export const borderWidth = 2.5;
/** Station dots use a 1px stroke. Cards, buttons, banners, and the tab bar use 3. */
export const borderWidthHairline = 1;
export const borderWidthEmphasis = 3;

export type FontStyle = {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
};

function textStyle(
  fontFamily: string,
  fontSize: number,
  lineHeight: number,
  letterSpacing: number,
): FontStyle {
  return { fontFamily, fontSize, lineHeight, letterSpacing };
}

/** Per-weight family names match expo-font / expo-google-fonts registrations. */
export const font = {
  display: textStyle("Fredoka_700Bold", 43, 54, -0.5),
  /** Page title, such as Arrivals. The wordmark stays on display. */
  screenTitle: textStyle("Fredoka_700Bold", 36, 45, -0.5),
  networkTitle: textStyle("Fredoka_700Bold", 34, 43, -0.5),
  /** Ride sharing title. */
  settingsTitle: textStyle("Fredoka_700Bold", 35, 44, 0),
  /** Station detail name, such as MacArthur. */
  stationTitle: textStyle("Fredoka_700Bold", 37, 46, -0.5),
  /** Friend detail name. */
  friendName: textStyle("Fredoka_700Bold", 34, 43, 0),
  /** Northbound and southbound headings. */
  directionTitle: textStyle("Fredoka_600SemiBold", 17, 22, 0),
  heading: textStyle("Fredoka_700Bold", 29, 36, 0),
  /** Station-collection total, such as 23 of 50 stations. */
  progressValue: textStyle("Fredoka_700Bold", 27, 34, 0),
  /** Profile stat, such as 23 stations. */
  statValue: textStyle("Fredoka_600SemiBold", 25, 31, 0),
  subheading: textStyle("Fredoka_600SemiBold", 19, 24, 0),
  /** Section title, such as Nearby stations. */
  sectionTitle: textStyle("Fredoka_600SemiBold", 20, 25, 0),
  body: textStyle("DMSans_400Regular", 13, 17, 0),
  bodyMedium: textStyle("DMSans_500Medium", 13, 17, 0),
  bodyMediumLarge: textStyle("DMSans_500Medium", 14, 18, 0),
  /** Stop names on a train sheet. */
  bodySemi: textStyle("DMSans_600SemiBold", 13, 17, 0),
  bodyBold: textStyle("DMSans_700Bold", 13, 17, 0),
  /** Search field text. */
  field: textStyle("DMSans_400Regular", 14, 18, 0),
  button: textStyle("DMSans_700Bold", 14, 18, 0),
  label: textStyle("DMSans_700Bold", 12, 15, 0),
  caption: textStyle("DMSans_500Medium", 11, 14, 0),
  /** Live status, such as Live now. */
  captionBold: textStyle("DMSans_700Bold", 11, 14, 0),
  /** Single-line notes, such as the arrivals refresh line. */
  captionSemi: textStyle("DMSans_600SemiBold", 11, 14, 0),
  /** Line chips and tab labels. */
  chip: textStyle("DMSans_700Bold", 10, 13, 0),
  /** City and station names drawn on the map. */
  mapLabel: textStyle("DMSans_700Bold", 9, 12, 0),
  /** Station names. */
  emphasis: textStyle("DMSans_700Bold", 16, 20, 0),
  /** Train destination on a friend detail, such as Toward Richmond. */
  rideTitle: textStyle("DMSans_700Bold", 22, 28, 0),
  networkName: textStyle("DMSans_700Bold", 21, 27, 0),
  /** Audience heading, such as Who can see my ride. */
  audienceTitle: textStyle("DMSans_700Bold", 19, 24, 0),
  /** Arrival minutes. */
  eta: textStyle("DMSans_700Bold", 15, 19, 0),
  /** Secondary row copy, such as a friend's ride status. */
  meta: textStyle("DMSans_500Medium", 12, 15, 0),
  /** Banner message. */
  note: textStyle("DMSans_400Regular", 12, 15, 0),
} as const;

export type LineName = keyof typeof lines;

export type LineSurface = {
  red: string;
  orange: string;
  yellow: string;
  green: string;
  blue: string;
};

export type SemanticColors = {
  bg: string;
  card: string;
  text: string;
  textMuted: string;
  border: string;
  accent: string;
  pop: string;
  success: string;
  warning: string;
  error: string;
  offline: string;
  tint: string;
  soft: string;
  warn: string;
  warnText: string;
  accentText: string;
  edge: string;
  /** Off-position toggle knob. */
  toggleKnob: string;
  /** Track behind the station-collection bar. */
  progressTrack: string;
};

export type MapRouteColors = {
  red: string;
  orange: string;
  yellow: string;
  green: string;
  blue: string;
};

export type MapTokens = {
  land: string;
  water: string;
  park: string;
  street: string;
  routeWidth: number;
  /** Route strokes. Dark uses lighter colors so the lines stay visible on dark land. */
  routes: MapRouteColors;
};

const shared = {
  lines,
  spacing,
  radius,
  borderWidth,
  borderWidthHairline,
  borderWidthEmphasis,
  font,
} as const;

const lightColors = {
  bg: primitives.cream,
  card: "#FFFDFA",
  text: primitives.ink,
  textMuted: "#405060",
  border: primitives.ink,
  accent: primitives.teal,
  pop: primitives.orange,
  success: "#1E6742",
  warning: "#744511",
  error: "#A32038",
  offline: "#405060",
  tint: primitives.fixedTint,
  soft: "#F0E5D6",
  warn: "#FFD9C5",
  warnText: primitives.ink,
  accentText: primitives.ink,
  edge: "#C6B9A5",
  toggleKnob: "#405060",
  progressTrack: "#FFEEE2",
} as const satisfies SemanticColors;

const darkColors = {
  bg: primitives.darkSurface,
  card: primitives.darkRaisedSurface,
  text: primitives.cream,
  textMuted: "#DFE6ED",
  border: primitives.cream,
  accent: primitives.teal,
  pop: primitives.orange,
  success: "#99DBAB",
  warning: "#FFD89E",
  error: "#FFA4B0",
  offline: "#DFE6ED",
  tint: "#254E4C",
  soft: "#415165",
  warn: "#674134",
  warnText: "#FFF0E4",
  accentText: "#B8F4E4",
  edge: "#667587",
  toggleKnob: "#FFE7D5",
  progressTrack: "#FFE7D5",
} as const satisfies SemanticColors;

const lightLineSurface = {
  red: "#FFE1E6",
  orange: "#FFDDC5",
  yellow: "#FFECAB",
  green: "#D9EED2",
  blue: "#DCEEFF",
} as const satisfies LineSurface;

const darkLineSurface = {
  red: "#623849",
  orange: "#654734",
  yellow: "#5D512F",
  green: "#355644",
  blue: "#39536A",
} as const satisfies LineSurface;

const lightMap = {
  land: "#F8EDDA",
  water: "#DCEEEB",
  park: "#D9E9CA",
  street: "#FFF9ED",
  routeWidth: 5,
  routes: {
    red: lines.red,
    orange: lines.orange,
    yellow: lines.yellow,
    green: lines.green,
    blue: lines.blue,
  },
} as const satisfies MapTokens;

const darkMap = {
  land: "#41454A",
  water: "#293E4B",
  park: "#495747",
  street: "#586473",
  routeWidth: 5,
  routes: {
    red: "#FFA4B0",
    orange: "#FFAA80",
    yellow: "#FFE081",
    green: "#9FE3AF",
    blue: "#A5D3FF",
  },
} as const satisfies MapTokens;

export const light = {
  ...lightColors,
  map: lightMap,
  lineSurface: lightLineSurface,
  ...shared,
} as const;

export const dark = {
  ...darkColors,
  map: darkMap,
  lineSurface: darkLineSurface,
  ...shared,
} as const;

export const themes = { light, dark } as const;

export type ThemeMode = keyof typeof themes;
export type ThemeTokens = (typeof themes)[ThemeMode];

type SameKeys<A, B> =
  Exclude<keyof A, keyof B> extends never
    ? Exclude<keyof B, keyof A> extends never
      ? true
      : never
    : never;

/** Fails typecheck when light and dark do not have the same keys. */
export const themeKeysMatch: SameKeys<typeof light, typeof dark> &
  SameKeys<(typeof light)["map"], (typeof dark)["map"]> &
  SameKeys<(typeof light)["lineSurface"], (typeof dark)["lineSurface"]> = true;

export type HardShadowStyle = {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
};

/**
 * Hard 3px offset shadow with no blur.
 * Pass `theme.border` so dark mode uses cream `#FFF8EC`.
 * Android does not draw these shadow props when elevation is 0, so Android needs an offset View behind the element.
 */
export const hardShadowOffset = 3;

export function hardShadow(color: string): HardShadowStyle {
  return {
    shadowColor: color,
    shadowOffset: { width: hardShadowOffset, height: hardShadowOffset },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  };
}
