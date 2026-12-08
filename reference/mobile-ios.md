# iOS stack menu

A menu for the mobile stack elective (after Phase 5). As for Android, the **reference pick** is **React Native with Expo, in TypeScript**: one codebase for both platforms, the same Express API behind it. Native Swift and Flutter are the alternatives.

Apple's rules change often. Read the current App Review Guidelines before you build anything that touches login, payments or user data.

## Before you start

- **You need a Mac for native iOS work** (Xcode only runs on macOS). With Expo you can build in the cloud with EAS Build and test on a real iPhone using Expo Go or a development build, without owning a Mac.
- An Apple Developer Program membership is needed to ship to TestFlight and the App Store.

## Choosing an approach

| Approach | Pick it when | Cost |
|---|---|---|
| **React Native + Expo** (reference) | You know React and TypeScript, and need iOS and Android | Some Apple-only features need native modules |
| Native: Swift + SwiftUI | Deep Apple features (widgets, Live Activities, App Intents), iOS-only | A new language, Xcode, a Mac |
| Flutter (Dart) | A team already on Flutter | A new language and ecosystem |

## The menu

| Category | Reference pick (Expo) | Native iOS | Flutter |
|---|---|---|---|
| Language | TypeScript | Swift (Objective-C for legacy code) | Dart |
| UI | React Native components, following Apple's Human Interface Guidelines | SwiftUI (UIKit in legacy apps) | Cupertino widgets |
| Navigation and links | Expo Router, universal links | NavigationStack | go_router |
| State | TanStack Query, Zustand | Observation (@Observable), @State, @Binding | Riverpod, Bloc |
| Architecture | Feature folders, API client layer | MVVM, The Composable Architecture, repository pattern | Clean Architecture |
| Networking | fetch with a typed client | URLSession (async/await), Alamofire | Dio, http |
| Local storage | expo-sqlite, MMKV, SecureStore | SwiftData, Core Data, UserDefaults, Keychain | Drift, Hive |
| Auth | Your API's auth, Sign in with Apple (expo-apple-authentication), Face ID | AuthenticationServices, LocalAuthentication | sign_in_with_apple, local_auth |
| Push | Expo Notifications (via APNs) | APNs, UserNotifications | firebase_messaging |
| Payments | RevenueCat (wraps StoreKit); Stripe for physical goods and services | StoreKit 2, Apple Pay | in_app_purchase, RevenueCat |
| Maps and location | react-native-maps, expo-location | MapKit, Core Location | apple_maps_flutter, geolocator |
| Camera and media | expo-camera, expo-image, expo-video | AVFoundation, PhotosUI, AVPlayer | camera, video_player |
| On-device AI | Call your API; on-device models when latency or privacy needs it | Core ML, Vision, Natural Language, Create ML, Apple Foundation Models | tflite, google_mlkit |
| Apple features | Expo modules where they exist | WidgetKit, App Intents, Live Activities, App Clips | Platform channels |
| Analytics | PostHog | App Store Connect analytics, PostHog | firebase_analytics |
| Crashes | Sentry | MetricKit, Xcode Organizer, Sentry | Sentry, Crashlytics |
| Testing | Jest, React Native Testing Library, Maestro | Swift Testing, XCTest, XCUITest, SwiftLint | flutter_test, integration_test |
| Build and CI | EAS Build, GitHub Actions | Xcode, Swift Package Manager, Fastlane, Xcode Cloud | flutter build, Codemagic |
| Signing | EAS manages certificates and profiles | Automatic signing, Fastlane match for teams | Codemagic signing |
| Distribution | EAS Submit to TestFlight, then App Store Connect | TestFlight, App Store Connect | TestFlight |
| Security | SecureStore, no secrets in the app bundle | Keychain, App Transport Security, Data Protection | flutter_secure_storage |

## Rules that catch people

| Area | What to know (check the current guidelines) |
|---|---|
| Login | If you offer third-party social login, Apple requires an equivalent privacy-focused option as well; Sign in with Apple meets it. |
| Payments | Digital goods and subscriptions used inside the app go through In-App Purchase. Physical goods and real-world services (bookings, deliveries) can use Stripe, Razorpay and similar. Rules differ by region. |
| Privacy | Privacy nutrition labels, a privacy policy URL, and permission prompts that explain why. |
| Review | Apps are reviewed by people. Broken links, placeholder content and login walls without a demo account get rejected. |
| Listing | Screenshots, previews and metadata; App Store Optimization is part of the Product and GTM track. |
