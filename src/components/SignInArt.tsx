import { SvgXml } from "react-native-svg";

import { brandTrainSvg, happyTrainSvg } from "@/components/signInSvg";

/** 21×21 brand mark from assets/icons/brand-train.svg. */
export function BrandTrainIcon() {
  return <SvgXml xml={brandTrainSvg} width={21} height={21} />;
}

/** 104×112 sticker from assets/images/happy-train.svg. Same art in light and dark. */
export function HappyTrainSticker() {
  return <SvgXml xml={happyTrainSvg} width={104} height={112} />;
}
