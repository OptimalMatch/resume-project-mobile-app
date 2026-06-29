# Milestones

Work through these in order and **commit after each one** — your commit history is part of the story you tell in interviews.

- [ ] **1. Scaffold.** Create an Expo + TypeScript app (`npx create-expo-app`) that boots in Expo Go / a simulator. Commit the green starting point.
- [ ] **2. Navigation.** Install `@react-navigation/native` + `@react-navigation/native-stack`. Register a **List** screen and a **Detail** screen in a `NavigationContainer`.
- [ ] **3. Fetch the API.** Pick a public REST API. In `src/api/client.ts`, write a `getItems()` helper. Render the results in a `FlatList` on the List screen.
- [ ] **4. Detail via params.** On row tap, `navigation.navigate('Detail', { item })`. Read `route.params` on the Detail screen and render it.
- [ ] **5. Loading & errors.** Show an `ActivityIndicator` while fetching, an empty state when there's no data, and an error message with a **Retry** button when the request fails.
- [ ] **6. Persist locally.** Add `@react-native-async-storage/async-storage`. Persist favorites (or last-viewed / a cache) so it survives an app restart.
- [ ] **7. Real build.** Run an **EAS build** (`eas build`) or export a binary. Capture screenshots / a short screen recording for your README and portfolio.

## Stretch
- [ ] Pull-to-refresh and pagination on the list
- [ ] Search / filter
- [ ] A dark theme toggle (persisted)
- [ ] A couple of component tests (Jest + React Native Testing Library)

## Tips
- Keep API calls out of components — put them in `src/api/`.
- Type your API responses; it makes the `FlatList` and Detail screen much safer.
- Free public APIs to try: PokéAPI, the GitHub REST API, TheMealDB, REST Countries, CoinGecko.
