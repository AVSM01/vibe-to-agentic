# Android stack menu

A menu for the mobile stack elective (after Phase 5). The **reference pick** reuses what the course already teaches: **React Native with Expo, in TypeScript**, talking to the same Express API. One codebase covers Android and iOS. Native Kotlin and Flutter are the alternatives when the app needs them.

Store rules and SDKs change often. Check Google's current docs and Play policies before you ship.

## Choosing an approach

| Approach | Pick it when | Cost |
|---|---|---|
| **React Native + Expo** (reference) | You know React and TypeScript, and need Android and iOS | Heavy native features may need custom native modules |
| Native: Kotlin + Jetpack Compose | Deep platform features, top performance, Android-only | A new language and toolchain |
| Flutter (Dart) | A team already on Flutter, or very custom UI | A new language; a different ecosystem from the web stack |

## The menu

| Category | Reference pick (Expo) | Native Android | Flutter |
|---|---|---|---|
| Language | TypeScript | Kotlin (Java for legacy code) | Dart |
| UI | React Native components, Material-style design | Jetpack Compose, Material Design 3 (XML layouts in legacy apps) | Material widgets |
| Navigation and deep links | Expo Router | Navigation Compose | go_router / Navigator 2.0 |
| State | TanStack Query, Zustand | ViewModel, StateFlow | Riverpod, Bloc |
| Architecture | Feature folders, API client layer | MVVM, Clean Architecture, repository pattern, Hilt or Koin | Clean Architecture, repository pattern |
| Networking | fetch with a typed client | Retrofit, OkHttp, Ktor Client | Dio, http |
| Local storage | expo-sqlite, MMKV, SecureStore | Room, DataStore | Drift, Hive, shared_preferences |
| Auth | Your API's auth, Google Sign-In, biometrics (expo-local-authentication) | Credential Manager, BiometricPrompt | firebase_auth, local_auth |
| Push | Expo Notifications (via FCM) | Firebase Cloud Messaging | firebase_messaging |
| Payments | RevenueCat (wraps Play Billing); Stripe or Razorpay for physical goods and services | Google Play Billing | in_app_purchase, RevenueCat |
| Maps and location | react-native-maps, expo-location | Maps SDK, Fused Location Provider, Geofencing | google_maps_flutter, geolocator |
| Camera and media | expo-camera, expo-image, expo-video | CameraX, Coil, Media3 (ExoPlayer) | camera, video_player |
| On-device AI | Call your API; on-device models when latency or privacy needs it | ML Kit, MediaPipe, LiteRT (TensorFlow Lite), Gemini Nano | google_mlkit, tflite |
| Analytics | PostHog | Firebase Analytics | firebase_analytics |
| Crashes | Sentry | Firebase Crashlytics, LeakCanary | Sentry, Crashlytics |
| Testing | Jest, React Native Testing Library, Maestro | JUnit, Espresso, MockK, Robolectric, Detekt | flutter_test, integration_test |
| Build and CI | EAS Build, GitHub Actions | Gradle, Android Studio, Fastlane, R8 | flutter build, Codemagic |
| Distribution | EAS Submit to Play Console; internal testing tracks | Play Console, signed AAB, Firebase App Distribution | Play Console |
| Background work | expo-background-task | WorkManager | workmanager |
| Security | SecureStore, no secrets in the app bundle | Android Keystore, certificate pinning, R8 obfuscation | flutter_secure_storage |

## Shipping to Google Play

- Play requires an Android App Bundle (AAB), a signing key you keep safe, and a completed Data safety form.
- New personal developer accounts must run a closed test with testers before production access. Check the current requirement.
- Store listing: title, short and full description, screenshots, feature graphic. App Store Optimization is part of the Product and GTM track.
- Monetisation: digital goods inside the app go through Play Billing; physical goods and real-world services can use Stripe or Razorpay.
