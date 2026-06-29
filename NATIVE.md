# Going native (Kotlin / Swift)

Targeting an **Android** or **iOS** native role? Build the *same app* — same milestones — with the platform's native stack. The concepts map almost one-to-one.

| Milestone (React Native)        | Android — Kotlin + Jetpack Compose            | iOS — Swift + SwiftUI                       |
|---------------------------------|-----------------------------------------------|---------------------------------------------|
| Expo + TypeScript scaffold      | New project in Android Studio (Compose)       | New project in Xcode (SwiftUI)              |
| React Navigation (native-stack) | Navigation Compose (`NavHost` + routes)       | `NavigationStack` + `NavigationLink`        |
| `fetch` REST helper             | Retrofit (or Ktor) + coroutines               | `URLSession` `async`/`await` + `Codable`    |
| `FlatList`                      | `LazyColumn`                                   | `List` / `ScrollView`                       |
| Route params (item → Detail)    | Typed nav args / a shared ViewModel           | Pass the model into the destination view    |
| Loading / error states          | `sealed` UI state + `collectAsState`          | `@State` enum (loading/loaded/error)        |
| Local persistence               | DataStore or Room                             | `UserDefaults` or SwiftData                 |
| Real build                      | Signed APK / AAB via Gradle                   | Archive + export via Xcode                  |

## On your resume (native track)
- Built a native **Android** app in **Kotlin** with **Jetpack Compose**, Navigation Compose, Retrofit, coroutines, and Room.
- Built a native **iOS** app in **Swift** with **SwiftUI**, `NavigationStack`, async `URLSession`, and SwiftData.

The hiring keywords are the same shape — mobile, navigation, REST API, local persistence — just spoken in the platform's language.
