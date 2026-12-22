# Railmates development

Development builds only. This app uses native modules (MapLibre, background location) that Expo Go cannot load.

Expo SDK 58 requires Node.js `^22.13.0`, `^24.3.0`, or newer. The machine that created this project was on Node 20, which npm rejects for these packages.

## First native build

From the project root, after installing dependencies:

```bash
npx expo run:ios
npx expo run:android
```

`run:ios` needs macOS with Xcode. `run:android` needs Android Studio and an emulator or a device. These commands generate the `ios` and `android` directories, compile the development client, and install it. Do not edit those directories by hand. Native configuration lives in `app.json` and is applied by config plugins the next time you prebuild.

After the development client is installed, start the bundler with:

```bash
npm start
```

That runs `expo start --dev-client`.

## Web preview

Start the web preview with `npx expo start --web --port 8081`. Sign in with the mock account, then
open `/arrivals?preview=offline` or `/map?preview=offline`. **Try again** shows the loading skeleton
for about a second before returning to the normal mock feed. To start at the skeleton, use
`?preview=loading` on either route. Use `?preview=underground` on Arrivals or Map to see cached
arrival estimates and the mock last-known position near MacArthur. Remove the query parameter to
return to the normal feed. The Underground preview does not use device location or signal data.

## Checks

```bash
npm run lint
npm run typecheck
npm test
```

GitHub Actions runs the same three commands on Ubuntu with Node 22.

## Architecture

Routes live in `src/app` (Expo Router). Screen components live in `src/screens`. Shared UI will live in `src/components`. Theme tokens and `ThemeProvider` live in `src/theme`. Typed mock transit data will live in `src/data/mock`. Ride detection will live in `src/features/ride`.

Background location and geofencing tasks must be registered with `TaskManager.defineTask` in the top-level scope of a module that the root layout imports. They must not be defined inside a component. That wiring is not in this stage yet. Friends only receive ride state (line and next stop). Raw coordinates are not published.

MapLibre is registered through the `@maplibre/maplibre-react-native` config plugin. The map screen and tile style URL come later. Location permission copy is in `app.json` for the iOS system prompts and in `src/lib/locationDisclosure.ts` for the in-app explanation shown before Android's system dialog, which cannot carry a custom sentence.
