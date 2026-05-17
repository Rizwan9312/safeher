# SafeHer — Project Summary & Architecture Reference

SafeHer is a privacy-first women's safety mobile application designed to address safety challenges in urban markets. The codebase is built with a decoupled, interface-first architecture, highly reusable premium UI components, and fully interactive mock services that simulate a real-time tracking ecosystem.

This document serves as a comprehensive index of everything that has been built so far, detailing the app's structural hierarchy, services, and design patterns to guide future development chats.

---

## 🛠️ Technology Stack
* **Framework:** Expo 54 (SDK `~54.0.33`) with React Native (`0.81.5`)
* **Language:** TypeScript (Fully typed interfaces & strict configurations)
* **React Version:** React `19.1.0` (Resolved using `--legacy-peer-deps` to preserve modern peer configurations)
* **Gestures & Animations:** `react-native-gesture-handler` + `react-native-reanimated` (v4 with Worklet runtime)
* **Maps & Core Services:** `react-native-maps` + `expo-location` + `expo-haptics`
* **Media & Uploads:** `expo-image-picker` for camera & gallery interactions
* **Design System:** Custom token-based theme using React Context `ThemeProvider` (No generic styles or heavy CSS libraries)

---

## 🗂️ Project Structure
```
safeher/
├── assets/                     # App icons, splash screens, and image assets
├── src/
│   ├── components/
│   │   └── ui/                 # Reusable premium styled UI components
│   ├── context/                # Global React Contexts (State & Side Effects)
│   ├── mocks/                  # Static mock database states
│   ├── navigation/             # Routing and Stack configurations
│   ├── screens/
│   │   ├── auth/               # Sign-up, validation, and onboarding screens
│   │   ├── drawer/             # Sidebar drawer screens (Real & Skeletons)
│   │   └── main/               # Bottom Tab navigation screens
│   ├── services/
│   │   ├── mock/               # Simulated API adapters
│   │   ├── index.ts            # Entrypoint exporting active adapters
│   │   └── interfaces.ts       # Declares decoupled service contracts
│   ├── theme/
│   │   ├── tokens.ts           # Typography, palette, spacing, and radius tokens
│   │   └── ThemeProvider.tsx   # React Theme Context Provider
│   ├── types/                  # Shared TypeScript models and nav parameters
│   └── utils/                  # Helper utilities (e.g. phone formatting)
├── App.tsx                     # Entrypoint wrapping Contexts and Navigators
├── app.json                    # Expo project configuration
└── package.json                # Dependencies and commands
```

---

## 🗺️ App Navigation Hierarchy
The app's routing is managed by RootNavigator.tsx, which splits navigation flows based on the user's authentication state:

```mermaid
graph TD
    A[RootNavigator] -->|Unauthenticated| B[AuthNavigator Stack]
    A -->|Authenticated| C[AppNavigator Drawer]
    
    subgraph AuthNavigator Stack
        B --> B1[OnboardingScreen]
        B1 --> B2[PhoneInputScreen]
        B2 --> B3[OTPVerificationScreen]
        B3 --> B4[EmergencyContactSetupScreen]
    end

    subgraph AppNavigator Drawer
        C -->|Main Screens| D[MainTabs Bottom Tab]
        C --> C1[SupportHubScreen]
        C --> C2[EvidenceVaultScreen]
        C --> C3[IncidentReportScreen]
        C --> C4[FakeCallScreen]
        C --> C5[SafeRouteScreen]
        C --> C6[TrustedCircleScreen]
        C --> C7[SettingsScreen]
        C --> C8[PremiumUpgradeScreen]
    end

    subgraph MainTabs Bottom Tab
        D --> D1[HomeScreen]
        D --> D2[MapScreen]
        D --> D3[JourneyScreen]
        D --> D4[CommunityFeedScreen]
        D --> D5[ProfileScreen]
    end
```

---

## ⚡ React State Contexts
SafeHer uses native React Context providers located in `src/context/` to govern all application states.
1. **AuthContext.tsx:** Governs authentication state, mock session lifetimes, `isAuthenticated` status, and handles OTP submission.
2. **UserContext.tsx:** Coordinates the logged-in user profile document and fully manages the **Trusted Circle** list (adding, reordering, and deleting priority contacts).
3. **LocationContext.tsx:** Accesses `expo-location` to gather live GPS coordinates, handles location tracking accuracy, and shares coordinates dynamically.
4. **SOSContext.tsx:** Coordinates the active SOS state. Links closely to location sharing, triggers alarms, and updates contact alert notifications.

---

## 🔌 Decoupled Service Architecture
The application uses a decoupled interface-first architecture for data retrieval. Core screens talk exclusively to TypeScript interfaces declared in `interfaces.ts`. The active implementation is exported in `src/services/index.ts`, letting you easily swap out the simulated services for real Firebase or REST API adapters in a single file modification.

### Service Contracts (`interfaces.ts`):
* **`IAuthService`:** Login via SMS trigger, OTP code verification, and Session closure.
* **`IUserService`:** Retrieve profiles, updates user databases, and manages trusted contacts.
* **`ISOSService`:** Triggers panic alerts, sends location details, and handles incident resolutions.
* **`IJourneyService`:** Coordinates the Safe Journey tracker (starting paths, processing scheduled safety check-ins, and completing journeys).
* **`IIncidentService`:** Coordinates reporting of nearby hazards and aggregates community maps.
* **`IEvidenceService`:** Uploads safety recordings (audio/video) to vault systems.
* **`ILocationService`:** Shares live tracking intervals with priority contacts.

---

## 🎨 Design System & UI Components
Styled strictly using custom, premium theme tokens inside `tokens.ts` (Colors, Typography, Margin Spacing, Radius Curves).

### Shared UI Kit Components (`src/components/ui/`):
* **Avatar.tsx:** Custom avatar. Displays user profile image if a `uri` is set, otherwise generates colored circles with the user's initials. Upgraded with dynamic photo upload support via `expo-image-picker`.
* **Button.tsx:** Styled button supporting multiple layouts (Primary, Secondary, Ghost, Danger) and interactive feedback.
* **Input.tsx:** Text input with built-in labels, focus animations, validation hooks, and error state indicators.
* **Card.tsx:** Elevated content container matching design parameters.
* **SafeAreaWrapper.tsx:** Prevents UI elements from overlapping with notches or status bars on physical devices.
* **Text.tsx:** Component applying strict typography tokens (h1, h2, h3, body, caption).
* **BottomSheet.tsx:** Reusable modal panels sliding up from the bottom.
* **Toast.tsx** & **Badge.tsx:** Animated system notifications and status pill badges.

---

## 📱 Feature Screen Implementations

### Auth Screens (`src/screens/auth/`):
* **Onboarding:** A clean interactive slide-through explaining SOS features, live route checking, and incident alerts.
* **Phone Input:** Handles validation and country code checking before triggering OTP workflows.
* **OTP Verification:** Renders simulated verification inputs, managing code submissions and retry cooldowns.
* **Emergency Contact Setup:** Seamless setup wizard for establishing a user's initial safety contacts.

### Main App Screens (`src/screens/main/`):
* **HomeScreen:** Feature-rich landing screen. Focuses on an **active SOS Panic Button** (with haptics), live journey tracking panel, dynamic safety tips carousel, and instant navigation shortcuts.
* **MapScreen:** Maps out community-reported incidents, highlighting local danger zones and active safety routes.
* **JourneyScreen:** Enables users to set up journeys with specific durations and scheduled check-in reminders (e.g., check-in every 10 mins).
* **CommunityFeed:** Renders posts reporting localized incidents (harassment, poorly lit areas, road blocks), allowing anonymous submissions.
* **ProfileScreen:** Upgraded with a premium photo upload feature:
  * Users can tap their profile picture in either the main screen or **Edit Profile** modal to trigger an action menu.
  * Accesses `expo-image-picker` to **Take Photo** (Camera) or **Choose from Library** (Gallery).
  * Automatically updates the user's `avatarUrl` within the `UserContext` and refreshes throughout the app instantly.

### Drawer Sidebar Screens (`src/screens/drawer/`):
* **TrustedCircleScreen:** Allows users to manage priority emergency contacts. Fully supports full CRUD actions, priority reordering, and phonebook synchronizing.
* **SettingsScreen:** Functional toggle configurations for notifications, location tracking, and audio recordings.
* **Skeletons (Support Hub, Safe Route, Evidence Vault, Fake Call):** Ready-to-go screen layouts with structured elements awaiting endpoint integrations.

---

## 🔮 Roadmap & Integration Guide for Next Chats
If you are taking over development, here are the recommended next steps:

1. **Implement Real Backend Connectors:**
   * Create production-ready classes inside `src/services/` that connect to your chosen backend API or Firebase Firestore.
   * Update `src/services/index.ts` to export the real service class rather than the `Mock` classes.
2. **Implement Real SMS Broadcasts:**
   * Integrate SMS Gateways (e.g., Twilio) in `sos.service` so that when a user triggers SOS, alert messages containing real-time GPS coordinates are automatically broadcasted to their `trustedContacts`.
3. **Finish Sidebar Feature Skeletons:**
   * **Evidence Vault:** Implement recording loops using `expo-av` so users can automatically record background audio when SOS is active, uploading them securely to cloud storage.
   * **Fake Call:** Implement trigger screens simulating incoming GSM calls using local system sounds and custom caller details.
