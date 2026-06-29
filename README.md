# Resume Project — Cross-Platform Mobile App (React Native + Expo)

Build a real mobile app that runs on **iOS and Android** from one codebase: it fetches live data from a public **REST API**, shows a scrollable list and a detail screen with **navigation**, caches data locally, and handles loading/error states like a real product. Pick any public API (movies, GitHub repos, recipes, crypto prices — your pick).

**📘 Full step-by-step guide:** https://alignresume.com/projects/react-native-mobile-app/

> Build it under **your own GitHub account**, committing per milestone. This repo is a **starter scaffold** — stubs with TODOs, not a finished app. Clone it, then fill in the TODOs yourself.

## Stack
React Native · Expo · TypeScript / JavaScript · React Navigation (native-stack) · REST API · AsyncStorage

> Targeting a **native** role instead? The same milestones map cleanly to **Android (Kotlin + Jetpack Compose)** or **iOS (Swift + SwiftUI)** — see [NATIVE.md](./NATIVE.md).

## Suggested structure
```
App.tsx                     # Expo entry — NavigationContainer + native-stack
src/screens/ListScreen.tsx  # fetch list from the API, FlatList, loading/error
src/screens/DetailScreen.tsx# show one item from route params
src/api/client.ts           # tiny fetch helper for the REST API
app.json                    # Expo config
```

## Build it (milestones — commit each)
- [ ] Scaffold an Expo + TypeScript app that boots in the simulator/Expo Go
- [ ] Add React Navigation with a List screen and a Detail screen (native-stack)
- [ ] Fetch real data from a public REST API and render it in a `FlatList`
- [ ] Tap a row to open Detail with the item passed via route params
- [ ] Handle loading spinners, empty states, and error/retry
- [ ] Persist something locally (favorites, last viewed, or a cache) with AsyncStorage
- [ ] Produce a real build — an EAS build or an exported binary — and a short demo clip/screenshots

See [MILESTONES.md](./MILESTONES.md) for the full checklist with hints.

## Stretch goals
- [ ] Pull-to-refresh + pagination · search/filter · a dark theme · a couple of tests

## Put it on your resume
- Built and shipped a **cross-platform mobile app** with **React Native (Expo)** in **TypeScript**, running on both **iOS** and **Android** from a single codebase.
- Consumed a public **REST API**, implemented **stack navigation** (list + detail), local persistence, and robust loading/error states; produced a real device build.
- *(Native track)* Re-implemented the same app natively in **Kotlin + Jetpack Compose** (Android) / **Swift + SwiftUI** (iOS) to target platform-specific roles.

Then score your updated resume free: https://alignresume.com/ats-score
