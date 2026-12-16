import { type TextStyle } from "react-native";

import { type FontStyle } from "@/theme/theme";

export function applyFont(style: FontStyle, color: string): TextStyle {
  return {
    color,
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
  };
}
