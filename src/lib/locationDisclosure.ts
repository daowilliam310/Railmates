/**
 * Shown in the app before the system permission prompt.
 * Android's system dialog does not accept a custom explanation, unlike iOS Info.plist.
 * The same sentences are set on the iOS usage-description keys in app.json.
 */
export const locationDisclosure = {
  whenInUse:
    "Railmates uses your location while you are using the app to show nearby BART stations and live arrivals.",
  background:
    "Railmates uses your location in the background to tell when you are on a train and to share only your line and next stop with friends you choose. Your exact location is not shared.",
} as const;
