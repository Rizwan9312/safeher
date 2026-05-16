# SafeHer — Women's Safety Companion
## Enterprise Technical Documentation Package

**React Native + TypeScript + Firebase**
Prepared for: Antigravity Development Team
Document Version: 1.0.0 | Classification: Internal / Confidential
Date: May 2026

---

> **About this document:** This is a single, unified documentation package covering all 12 architectural domains plus a complete phase-by-phase implementation roadmap. Every section is written as an actionable specification — not conceptual guidance. Antigravity can pick this up and execute without requiring clarification.

---

## Table of Contents

1. [Project Overview & Market Context](#1-project-overview--market-context)
2. [System Architecture Design](#2-system-architecture-design)
3. [Scalability Planning](#3-scalability-planning)
4. [Security Design](#4-security-design)
5. [Database Design](#5-database-design)
6. [API Design & Integration](#6-api-design--integration)
7. [Performance Optimization](#7-performance-optimization)
8. [Testing Strategy (QA)](#8-testing-strategy-qa)
9. [DevOps & Deployment](#9-devops--deployment)
10. [Monitoring & Logging](#10-monitoring--logging)
11. [User Experience (UX/UI)](#11-user-experience-uxui)
12. [Maintenance & Continuous Improvement](#12-maintenance--continuous-improvement)
13. [Implementation Roadmap — Phase 1: Frontend](#13-implementation-roadmap--phase-1-frontend)
14. [Implementation Roadmap — Phase 2: Backend](#14-implementation-roadmap--phase-2-backend)
15. [Implementation Roadmap — Phase 3: Integration & Testing](#15-implementation-roadmap--phase-3-integration--testing)
16. [Implementation Roadmap — Phase 4: Deployment & Monitoring](#16-implementation-roadmap--phase-4-deployment--monitoring)
17. [Appendix A: Complete File Structure](#17-appendix-a-complete-file-structure)
18. [Appendix B: Pakistan Helplines Reference](#18-appendix-b-pakistan-helplines-reference)

---

# 1. Project Overview & Market Context

## 1.1 Product Vision & Core Value Proposition

SafeHer is a production-grade mobile safety ecosystem for women, built on React Native (iOS + Android) with a Firebase backend. The application functions as a real-time personal guardian, combining AI-assisted threat detection, one-tap SOS emergency response, live GPS sharing, evidence capture, community safety intelligence, and integrated crisis support into a single, privacy-first platform.

**Core value proposition:** SafeHer is the only women's safety app built ground-up for South Asian urban markets — with offline-resilient core safety features, local payment integrations (JazzCash, Easypaisa), Urdu/English bilingual UI, and community intelligence sourced from real incidents reported by women in the same neighborhoods.

---

## 1.2 Market Analysis & Target Audience

**Primary market:** Pakistan (Lahore, Karachi, Islamabad), India (tier-1 and tier-2 cities), MENA.
**Secondary market:** Southeast Asia, UK diaspora communities.

| Metric | Data Point |
|---|---|
| Global safety app market (2025) | $2.65 billion USD, growing at 13.7% CAGR through 2035 |
| Women feeling unsafe walking alone at night | 60% globally; 74% in Pakistan (Gallup 2024) |
| UN Women data | 1 in 3 women globally experience physical violence in lifetime |
| App retention problem | 68% of users abandon safety apps within 90 days — solved by daily utility features |
| South Asia underservice | No market leader with localized infrastructure in PK/BD/IN tier-2+ |
| Corporate demand | Rising women's safety mandates from enterprises, universities, NGOs |

### Primary User Personas

**Persona A — Urban Professional (Aisha, 26, Lahore):** Uses ride-hailing daily, commutes alone after dark, needs discreet SOS and fake call.

**Persona B — University Student (Zara, 21, Karachi):** High-risk campus environment, needs journey check-ins and trusted circle monitoring.

**Persona C — Domestic Abuse Survivor (Sana, 34, Islamabad):** Needs stealth mode, quick-exit, legal support hub, and disguised app icon.

**Persona D — Working Mother (Fatima, 38, Lahore):** Monitors daughter's live location, needs family plan and geofence alerts.

---

## 1.3 Competitive Landscape

| Product | Strengths | Gaps SafeHer Fills |
|---|---|---|
| bSafe (Norway) | Live tracking, SOS | No South Asia localization, no offline mode, English only |
| Life360 (US) | Family tracking | Not safety-focused, no SOS, expensive, no PK payments |
| Nirbhaya (India) | Basic SOS | Android only, no AI, no community feed, inactive development |
| Shake2Safety (PK) | Shake SOS | Single feature, no journey mode, no evidence vault |
| SafeHer (this app) | Full ecosystem | Offline SOS, AI threat detection, Urdu UI, local payments, community intelligence |

---

## 1.4 Success Metrics & KPIs

| KPI | Target | Notes |
|---|---|---|
| Downloads — Month 3 | 10,000 | App Store + Play Store combined |
| Downloads — Month 12 | 100,000 | Organic + partnership growth |
| DAU/MAU ratio | >35% | Daily utility drives retention above industry average |
| Premium conversion | 8–12% | Free to paid within 60 days of install |
| SOS activation time | <3 seconds | Time from button hold to alert sent |
| App crash rate | <0.5% | Firebase Crashlytics target |
| App cold start time | <2.5 seconds | React Native + Hermes bundle optimization |
| Month-12 ARR | $200K–$480K USD | 10K paid users at avg $3.50/month |

---

# 2. System Architecture Design

## 2.1 Architecture Overview

SafeHer uses a client-centric architecture where the React Native app is the primary interface. Firebase serves as the BaaS (Backend as a Service) layer, eliminating the need for a custom REST server for 90% of operations. Cloud Functions handle business logic that cannot live client-side — SOS alert dispatch, evidence upload processing, and subscription validation.

> **Architecture Pattern:** Client-Heavy BaaS with Event-Driven Cloud Functions.
> **Rationale:** Minimizes latency for safety-critical operations (SOS must fire in under 3 seconds). Maximizes offline resilience via Firestore's built-in offline persistence. Reduces backend maintenance burden for a startup team.

### High-Level System Layers

| Layer | Service | Responsibility |
|---|---|---|
| Layer 1 | React Native + TypeScript (Client) | All UI, navigation, local state, offline cache, Bluetooth mesh (Phase 3) |
| Layer 2 | Firebase Auth | OTP/SMS auth, session management, JWT token issuance |
| Layer 3 | Firestore | Primary database — users, contacts, incidents, journeys, recordings |
| Layer 4 | Firebase Realtime Database | Live GPS coordinates — high-frequency writes, sub-100ms latency required |
| Layer 5 | Cloud Functions (Node.js 20) | SOS dispatch, SMS via Twilio, push notifications, evidence processing |
| Layer 6 | Firebase Storage | Encrypted evidence files (audio/video/photos) with per-user access rules |
| Layer 7 | FCM | Push notifications for SOS alerts, check-in reminders, community alerts |
| Layer 8 | External APIs | Twilio (SMS/calls), Google Maps Platform, Stripe + JazzCash (payments) |

---

## 2.2 Technology Stack Rationale

### React Native + TypeScript

**Decision:** React Native over Flutter or native iOS/Android.

**Rationale:** Single codebase for iOS and Android reduces team size requirement by approximately 40%. TypeScript adds compile-time safety critical for a safety app where a type error could cause a missed SOS. Expo managed workflow for Phase 1 (faster iteration), ejected to bare workflow before App Store submission for native module access (background location, Bluetooth).

**Trade-off accepted:** React Native has approximately 15% performance overhead versus native for animations. Mitigated by using Reanimated 3 (runs on UI thread) for all safety-critical animations — the SOS countdown and alert screens.

### Firebase (BaaS)

**Decision:** Firebase over a custom Node.js/PostgreSQL backend.

**Rationale:** Firestore's real-time listeners are essential for live location sharing without polling. Firebase Auth handles OTP SMS authentication natively, which is critical for Pakistan where email auth has low adoption. Built-in offline persistence ensures core SOS data survives connectivity loss. Firebase scales automatically to 1M+ concurrent users without infrastructure management.

**Trade-off accepted:** Firebase vendor lock-in. Mitigated by abstracting all Firebase calls behind a service layer at `src/services/firebase/` so the team can substitute with a custom backend if needed without touching UI components.

---

## 2.3 Component Hierarchy

```
App.tsx
└── NavigationContainer
    ├── AuthStack
    │   ├── PhoneInputScreen
    │   ├── OTPVerificationScreen
    │   ├── OnboardingScreen
    │   └── EmergencyContactSetupScreen
    └── AppStack
        ├── DrawerNavigator
        │   ├── SupportHubScreen
        │   ├── EvidenceVaultScreen
        │   ├── IncidentReportScreen
        │   ├── FakeCallScreen
        │   ├── SettingsScreen
        │   └── PremiumUpgradeScreen
        └── BottomTabNavigator
            ├── HomeScreen
            ├── MapScreen
            ├── JourneyScreen
            ├── CommunityFeedScreen
            └── ProfileScreen
```

**Shared providers (outermost to innermost):**
`ThemeProvider → AuthProvider → UserProvider → LocationProvider → SOSProvider → NotificationProvider → NavigationContainer`

---

## 2.4 Third-Party Integrations

| Integration | Purpose |
|---|---|
| Twilio Verify + SMS | OTP authentication, SOS SMS dispatch |
| Google Maps SDK (react-native-maps) | Live map, route planner, safe spots layer |
| Stripe SDK | Global card payments for Premium subscription |
| JazzCash REST API | Pakistan mobile wallet payments |
| Easypaisa REST API | Pakistan mobile wallet payments (secondary) |
| Firebase ML Kit (on-device) | Motion anomaly detection for AI threat feature (Phase 2) |
| Agora or Daily.co SDK | Live audio streaming for SOS evidence (Phase 3) |

---

# 3. Scalability Planning

## 3.1 User Load Projections

| Phase | Timeline | Estimated Load |
|---|---|---|
| Launch | Month 1–3 | 500 concurrent users, 5K registered |
| Growth | Month 6 | 5,000 concurrent, 50K registered |
| Scale | Month 12 | 20,000 concurrent, 200K registered |
| Target | Year 3 | 100,000 concurrent, 2M registered |

Firebase Firestore automatically scales to these loads. The Realtime Database — used for live GPS — requires shard planning at 200K+ concurrent writers. Implement database sharding by city prefix (for example `/locations/lahore/{uid}`) at Month 6.

---

## 3.2 Database Scaling Strategy

- **Firestore:** Use collection group queries sparingly. Denormalize read-heavy data — store contact names inside the incident document rather than by reference. Every list query uses `startAfter()` cursor pagination, never offset. Default page size: 20 documents.

- **Realtime Database:** Shard by geography at scale. Implement connection pooling via Firebase Realtime Database REST API for server-side reads. Location nodes auto-expire via the `sharingUntil` timestamp field.

- **Composite indexes:** Define all composite indexes in `firestore.indexes.json` before deploying. Missing indexes cause full collection scans in production and will cause the community feed to time out at scale.

---

## 3.3 API Rate Limiting

- **Cloud Functions:** Implement per-user rate limiting via a Firestore rate-limit document (`uid → { count, windowStart }`). SOS dispatch is exempt from rate limiting with no exceptions.

- **Twilio SMS:** Limit to 10 SMS per hour per user. Burst allowance of 50 for SOS events. Enforced via Cloud Function middleware.

- **Google Maps API:** Cache geocoded results in Firestore for 24 hours. Implement request deduplication for concurrent map renders.

- **Firebase Auth:** OTP limited to 5 attempts per 10 minutes per phone number — enforced natively by Firebase.

---

## 3.4 Infrastructure Scaling Recommendations

- Enable Firebase Performance Monitoring from Day 1 to establish baselines before traffic grows.

- Deploy Cloud Functions in `us-central1` (default) and `asia-south1` (Mumbai) for Pakistan/India latency optimization. Use Firebase Hosting with CDN for all static assets.

- At 50K+ users: migrate Cloud Functions to Cloud Run for finer-grained scaling control and to avoid cold start penalties on infrequently-called functions.

- At 200K+ users: evaluate moving live GPS to a dedicated WebSocket server (Ably or Pusher) for more predictable latency SLAs than Realtime Database can guarantee.

---

# 4. Security Design

## 4.1 Authentication & Authorization Strategy

**Authentication:** Firebase Auth with phone number (OTP via SMS). Phone auth is mandatory — email/password auth is not offered. In Pakistan and India, mobile number is the primary identity. SMS OTP has higher adoption and lower phishing risk than password auth.

**Session management:** Firebase Auth ID tokens (JWTs) expire every 1 hour. Refresh tokens stored in React Native Keychain (iOS) or Android Keystore — never in AsyncStorage. Force token refresh on app foreground via `onAuthStateChanged` listener.

**Authorization:** Role-based. Roles: `user`, `premium_user`, `admin`. Role stored in Firestore `users/{uid}/role` field. Firebase Security Rules enforce role-based access on all collections. Client-side role checks are for UX gating only — the security rules are the authoritative enforcement layer.

---

## 4.2 Data Encryption Requirements

| Data Category | Encryption Approach |
|---|---|
| Data in transit | TLS 1.3 enforced for all Firebase connections. Certificate pinning via `network_security_config.xml` (Android) and `NSAppTransportSecurity` (iOS). |
| Firestore data at rest | Firebase handles AES-256 at rest automatically. No additional action required for standard user profile data. |
| Evidence files (Storage) | Client-side encryption before upload using `react-native-aes-crypto`. Key derived from user UID + device fingerprint. Files labeled as "AES-256 Client-Encrypted" in UI. |
| Location data | GPS coordinates in Realtime Database are highly sensitive. Security rules restrict read access to the user and their explicit trusted contacts only. |
| SOS SMS content | Twilio transmits via TLS. Message content contains GPS coordinate link only — no PII beyond the destination phone number. |

---

## 4.3 Firebase Security Rules Specification

The following rules must be deployed to Firestore, Realtime Database, and Storage before any production data is written. These rules are the security boundary — frontend checks are supplementary only.

### Firestore Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Users: read and write own profile only
    match /users/{uid} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if request.auth != null && request.auth.uid == uid;
    }

    // Trusted contacts subcollection: owner only
    match /users/{uid}/trusted_contacts/{contactId} {
      allow read, write: if request.auth.uid == uid;
    }

    // Incidents: community read (authenticated), write own only
    match /incidents/{incidentId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid;
      allow update, delete: if request.auth.uid == resource.data.uid;
    }

    // Journeys: private to user only
    match /journeys/{uid}/records/{journeyId} {
      allow read, write: if request.auth.uid == uid;
    }

    // Evidence metadata: private to user only
    match /evidence/{uid}/files/{fileId} {
      allow read, write: if request.auth.uid == uid;
    }

    // SOS events: owner read only, Cloud Function write via Admin SDK
    match /sos_events/{eventId} {
      allow read: if request.auth.uid == resource.data.uid;
      allow write: if false; // Admin SDK only
    }
  }
}
```

### Storage Rules

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /evidence/{uid}/{fileId} {
      allow read, write: if request.auth != null
        && request.auth.uid == uid
        && request.resource.size < 50 * 1024 * 1024; // 50MB per file limit
    }
    match /profiles/{uid}/{fileId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == uid
        && request.resource.size < 5 * 1024 * 1024; // 5MB profile photo limit
    }
  }
}
```

### Realtime Database Rules

```json
{
  "rules": {
    "locations": {
      "$uid": {
        ".read": "auth != null && (auth.uid == $uid || root.child('trusted_access/' + $uid + '/' + auth.uid).val() == true)",
        ".write": "auth != null && auth.uid == $uid"
      }
    }
  }
}
```

---

## 4.4 OWASP Mobile Top 10 Compliance

| Risk | Mitigation |
|---|---|
| M1: Improper Platform Usage | Keychain/Keystore for tokens. No sensitive data in logs. Intent filters restricted on Android. |
| M2: Insecure Data Storage | No sensitive data in AsyncStorage. Evidence encrypted client-side before upload. No PII in Redux DevTools in production builds. |
| M3: Insecure Communication | TLS 1.3 enforced. Certificate pinning enabled. `android:usesCleartextTraffic="false"` in manifest. |
| M4: Insecure Authentication | OTP-only authentication. No passwords. Biometric app lock as second factor for opening app. |
| M5: Insufficient Cryptography | AES-256 for evidence files. PBKDF2 key derivation. No MD5 or SHA1 usage anywhere in codebase. |
| M6: Insecure Authorization | Firebase Security Rules are the authoritative enforcement layer — client-side checks are UX only. |
| M7: Client Code Quality | TypeScript strict mode. ESLint security plugin. No `eval()`. Dependency audit in CI/CD pipeline. |
| M8: Code Tampering | React Native Hermes engine with bytecode compilation. ProGuard/R8 enabled for Android release builds. |
| M9: Reverse Engineering | Hermes bytecode obfuscation. ProGuard on Android. No API keys in source code — all via Firebase Remote Config or environment variables. |
| M10: Extraneous Functionality | No debug endpoints in production builds. `__DEV__` flag strips all dev tools from release bundle. |

---

## 4.5 Sensitive Data Handling Protocols

- **PII minimization:** Collect only name, phone number, blood group (optional), and emergency contacts. No email address, no national ID numbers, no biometric data stored server-side.

- **Data residency:** Firebase project in `asia-south1` (Mumbai). Complies with Pakistan PDPA and India PDPB frameworks.

- **Right to deletion:** Cloud Function `deleteUserData` triggered on account deletion. Deletes Firestore user document, evidence files, location history, and contact relationships. Completes within 30 days as required by regulation.

- **Stealth mode:** App disguises itself as "Calculator" on the home screen. No PII visible in notification previews on lock screen — disable notification content display. Use `FLAG_SECURE` on Android and `UIApplicationProtectedDataUntilFirstUserAuthentication` on iOS to prevent screenshots in the recent app switcher.

- **Audit logging:** All SOS events, authentication events, and data deletion requests logged to Cloud Logging with a 90-day retention sink.

---

# 5. Database Design

## 5.1 Firestore Collection Schema

**Primary database:** Firestore. **Live GPS only:** Realtime Database. **Naming convention:** camelCase fields, snake_case collection names.

---

### Collection: `users/{uid}`

| Field | Type | Description |
|---|---|---|
| uid | string | Firebase Auth UID |
| name | string | Display name |
| phone | string | E.164 format: +923001234567 |
| profilePhotoUrl | string? | Firebase Storage URL |
| bloodGroup | string? | "A+" / "B+" / "O+" / "AB+" etc. |
| medicalNotes | string? | Free text, max 500 characters |
| role | string | "user" / "premium_user" / "admin" |
| subscriptionExpiry | Timestamp? | null for free tier |
| language | string | "en" / "ur" |
| stealthMode | boolean | App disguise enabled flag |
| sosMethod | string | "button" / "shake" / "volume_keys" |
| checkInInterval | number | 5, 10, or 15 (minutes) |
| createdAt | Timestamp | Account creation time |
| lastActiveAt | Timestamp | Last app foreground timestamp |

### Subcollection: `users/{uid}/trusted_contacts/{contactId}`

| Field | Type | Description |
|---|---|---|
| contactId | string | Firestore auto-generated ID |
| name | string | Contact display name |
| phone | string | E.164 format |
| priority | number | 1 = first called in SOS, max 10 |
| locationShareConsent | boolean | Whether contact can see user's location |
| addedAt | Timestamp | When contact was added |

---

### Collection: `journeys/{uid}/records/{journeyId}`

| Field | Type | Description |
|---|---|---|
| journeyId | string | Firestore auto-generated ID |
| uid | string | Owner's Firebase Auth UID |
| destination | string | Human-readable address |
| destinationCoords | GeoPoint | Destination coordinates |
| originCoords | GeoPoint | Start coordinates |
| startedAt | Timestamp | Journey start time |
| expectedArrival | Timestamp | Calculated ETA |
| arrivedAt | Timestamp? | null until confirmed |
| status | string | "active" / "arrived" / "sos_triggered" / "cancelled" |
| checkInIntervalMinutes | number | 5, 10, or 15 |
| lastCheckIn | Timestamp? | Most recent successful check-in |
| missedCheckIns | number | Increments if check-in missed |
| shareToken | string? | UUID for shareable public tracking link |
| routePolyline | string? | Encoded polyline for map display |

---

### Collection: `incidents/{incidentId}`

| Field | Type | Description |
|---|---|---|
| incidentId | string | Firestore auto-generated ID |
| uid | string? | null if anonymous report |
| type | string | "harassment" / "stalking" / "assault" / "theft" / "unsafe_road" / "safe_spot" / "other" |
| description | string | Max 1,000 characters |
| location | GeoPoint | Incident coordinates |
| locationAddress | string | Reverse-geocoded human-readable address |
| city | string | Index field for geographic queries (e.g., "lahore") |
| isAnonymous | boolean | Whether reporter identity is hidden |
| isUrgent | boolean | Admin-flagged or auto-flagged as high risk |
| mediaUrls | string[]? | Firebase Storage URLs for attached media |
| helpfulCount | number | Community reaction counter |
| reportedAt | Timestamp | Report submission time |
| expiresAt | Timestamp | Auto-delete 30 days after reporting |

---

### Collection: `evidence/{uid}/files/{fileId}`

| Field | Type | Description |
|---|---|---|
| fileId | string | Firestore auto-generated ID |
| uid | string | Owner's Firebase Auth UID |
| type | string | "audio" / "video" / "photo" / "screenshot" |
| storagePath | string | Full Firebase Storage path |
| durationSeconds | number? | Duration for audio and video files |
| fileSizeBytes | number | File size in bytes |
| isEncrypted | boolean | Always true in production |
| locationAtCapture | GeoPoint? | GPS coordinates at time of capture |
| capturedAt | Timestamp | Recording/capture time |
| sharedWithAuthorities | boolean | Whether shared with police/NGO |
| autoDeleteAt | Timestamp? | User-configured auto-deletion date |

---

### Collection: `sos_events/{eventId}`

| Field | Type | Description |
|---|---|---|
| eventId | string | Firestore auto-generated ID |
| uid | string | Owner's Firebase Auth UID |
| triggeredAt | Timestamp | SOS activation time |
| triggerMethod | string | "button" / "shake" / "volume_keys" / "missed_checkin" |
| locationAtTrigger | GeoPoint | GPS coordinates at trigger moment |
| locationAddress | string | Reverse-geocoded address |
| contactsNotified | string[] | Array of phone numbers that received SMS |
| smsSentAt | Timestamp? | When Twilio SMS was dispatched |
| callInitiatedAt | Timestamp? | When Twilio call was initiated to priority-1 contact |
| resolvedAt | Timestamp? | When user marked as safe |
| status | string | "active" / "resolved" / "cancelled" |

---

### Realtime Database: `/locations/{uid}`

| Field | Type | Description |
|---|---|---|
| lat | number | Latitude |
| lng | number | Longitude |
| accuracy | number | GPS accuracy in meters |
| speed | number? | Speed in m/s, null if stationary |
| heading | number? | Direction in degrees 0–360 |
| updatedAt | number | Unix timestamp in milliseconds |
| sharingUntil | number | Unix timestamp — node auto-expires after this time |
| isSharing | boolean | Master sharing toggle |

---

## 5.2 Indexing Strategy

All composite indexes defined in `firestore.indexes.json`. Missing indexes cause runtime errors in production. Required composite indexes:

| Collection | Fields | Purpose |
|---|---|---|
| incidents | city ASC, reportedAt DESC | Community feed by city, newest first |
| incidents | city ASC, type ASC, reportedAt DESC | Filtered community feed by type |
| incidents | uid ASC, reportedAt DESC | User's own report history |
| journeys/{uid}/records | status ASC, startedAt DESC | Active and past journeys list |
| sos_events | uid ASC, triggeredAt DESC | User's SOS history |
| evidence/{uid}/files | capturedAt DESC | Evidence vault sorted by newest |

---

## 5.3 Backup & Recovery Procedures

- **Firestore:** Enable Point-in-Time Recovery (PITR) for 7-day rollback window. Schedule daily exports to Cloud Storage bucket `gs://safeher-backups` via Cloud Scheduler.

- **Realtime Database:** Location data is ephemeral by design. No backup required — location nodes auto-expire via the `sharingUntil` timestamp.

- **Evidence files (Storage):** Versioning enabled on the Storage bucket. Soft delete retention: 30 days. Users can recover deleted files within this window.

- **Recovery SLA:** RPO (Recovery Point Objective) = 24 hours. RTO (Recovery Time Objective) = 4 hours.

---

# 6. API Design & Integration

## 6.1 API Architecture Decision

**Decision:** Firebase SDK direct calls (not REST) for all CRUD operations. Cloud Functions (HTTPS callable functions) for server-side business logic. This eliminates a custom REST API layer for 90% of operations.

All Cloud Functions are TypeScript HTTPS callable functions invoked via the Firebase SDK: `functions.httpsCallable('functionName')(data)`. Authentication is automatic — the Firebase SDK attaches the current user's ID token to every call.

---

## 6.2 Cloud Functions Specifications

### Function: `triggerSOS`

**Request:**

| Field | Type | Required | Description |
|---|---|---|---|
| location.lat | number | Yes | Latitude at trigger moment |
| location.lng | number | Yes | Longitude at trigger moment |
| location.accuracy | number | Yes | GPS accuracy in meters |
| triggerMethod | string | Yes | "button" / "shake" / "volume_keys" / "missed_checkin" |
| silentMode | boolean | Yes | Suppress audio alerts if true |

**Response:**

| Field | Type | Description |
|---|---|---|
| eventId | string | Created SOS event document ID |
| contactsNotified | number | Count of SMS messages sent |
| nearestStation.name | string | Nearest police station name |
| nearestStation.distance | string | Formatted distance, e.g., "1.2 km" |
| nearestStation.phone | string | Police station phone number |

**Execution logic:** (1) Validate auth token. (2) Fetch user profile and trusted contacts from Admin SDK. (3) Write `sos_events` document. (4) Reverse-geocode coordinates via Google Maps API. (5) Build SMS: "URGENT: [Name] triggered SOS at [address]. Live location: maps.google.com/...". (6) Send SMS to all trusted contacts via Twilio in parallel using `Promise.all`. (7) Send FCM push notification to each contact. (8) Initiate Twilio call to priority-1 contact with TwiML voice message. (9) Find nearest police station via Google Places API. (10) Return response. Target execution time: under 2 seconds.

---

### Function: `startJourney`

**Request:**

| Field | Type | Description |
|---|---|---|
| destination | string | Human-readable destination address |
| destinationCoords | { lat, lng } | Destination coordinates |
| checkInIntervalMinutes | 5 / 10 / 15 | How often to prompt check-in |
| expectedDurationMinutes | number | Estimated journey time |

**Response:**

| Field | Type | Description |
|---|---|---|
| journeyId | string | Created journey document ID |
| shareToken | string | UUID for public tracking link |
| checkInScheduledAt | Timestamp | Time of first check-in prompt |

---

### Function: `processCheckIn`

**Request:**

| Field | Type | Description |
|---|---|---|
| journeyId | string | Active journey document ID |
| location | { lat, lng } | Current coordinates |

**Logic:** Verify journey is active. Update `lastCheckIn` timestamp. If user is within 200 meters of destination, auto-complete the journey. Otherwise, schedule the next check-in via Cloud Tasks. If the check-in is 2 minutes overdue, send FCM reminder. If 5 minutes overdue, automatically call `triggerSOS` with method `missed_checkin`.

---

### Function: `reportIncident`

**Request:**

| Field | Type | Description |
|---|---|---|
| type | string | Incident type enum |
| description | string | Max 1,000 characters |
| location | { lat, lng } | Incident coordinates |
| isAnonymous | boolean | Hide reporter identity |
| mediaFileIds | string[]? | Storage paths of already-uploaded files |

---

### Function: `createSubscription`

**Request:**

| Field | Type | Description |
|---|---|---|
| plan | "monthly" / "annual" | Subscription tier |
| paymentMethod | "stripe" / "jazzcash" / "easypaisa" | Payment provider |
| paymentToken | string | Provider-specific payment token |

**Response:**

| Field | Type | Description |
|---|---|---|
| subscriptionId | string | Provider subscription ID |
| expiresAt | Timestamp | Subscription end date |
| receiptUrl | string? | PDF receipt URL |

---

## 6.3 Standardized Error Codes

| Error Code | Client Handling |
|---|---|
| `unauthenticated` | Missing or invalid auth token — force re-authentication |
| `permission-denied` | Correct user but insufficient role — show upgrade prompt |
| `not-found` | Document not found — refresh data and retry |
| `resource-exhausted` | Rate limit exceeded — show retry countdown |
| `internal` | Unhandled server error — log to Crashlytics, show generic error |
| `unavailable` | Firebase service down — queue locally and retry on reconnect |

---

## 6.4 Authentication Flow

1. User enters phone number → client calls `Firebase Auth signInWithPhoneNumber()`
2. Firebase dispatches OTP via Twilio SMS → user enters 6-digit code
3. Client calls `confirmationResult.confirm(otp)` → Firebase Auth returns `UserCredential`
4. Client checks if `Firestore users/{uid}` exists. If not (new user), route to Onboarding. If yes, route to Home.
5. All subsequent Firebase SDK calls automatically include the ID token. Token auto-refreshes every 55 minutes.

---

# 7. Performance Optimization

## 7.1 React Native Bundle Optimization

- **Hermes engine:** Enable `{ "expo": { "jsEngine": "hermes" } }` in `app.json`. Reduces cold start time by approximately 35%.

- **Code splitting:** Use `React.lazy()` + `Suspense` for non-critical screens — Evidence Vault, Support Hub, and Settings load lazily. Home, SOS, Map, and Journey screens load eagerly.

- **Image optimization:** Use `expo-image` (replaces `react-native-fast-image`). WebP format for all in-app images. Maximum dimensions at 2x screen resolution.

- **Bundle analysis:** Run `npx react-native bundle --dev false` and analyze with `source-map-explorer` before each release. Target: under 4MB bundle size.

- **List performance:** All `FlatList`/`SectionList` components use `getItemLayout` for fixed-height items, `keyExtractor` returning stable IDs, and `removeClippedSubviews={true}`.

---

## 7.2 Firebase Query Optimization

- Never fetch entire collections. All Firestore queries use `.limit()`. Community feed: 20. Journey history: 10. Evidence list: 20.

- Unsubscribe from all Firestore listeners in `useEffect` cleanup functions. Memory leaks from orphaned listeners are a top React Native crash cause.

- Use Firestore `writeBatch()` when creating multiple documents atomically — for example, SOS event creation plus contact notification log.

- Cache frequently-read static data (helplines list, safe spots near home) in Firestore offline cache. Set `persistenceEnabled: true` in SDK config.

---

## 7.3 Mobile-Specific Performance

- **Background location:** Use `expo-location` with `accuracy: Location.Accuracy.Balanced` when not in active SOS mode. Switch to `High` accuracy only during SOS or active journey.

- **GPS update frequency:** Journey mode: 30-second intervals. SOS mode: 5-second intervals. Idle: no updates at all.

- **Map rendering:** Cluster markers when more than 10 incidents are visible. Use `MapView`'s `maxZoomLevel` prop to prevent excessive tile requests.

- **Offline queue:** Firestore offline persistence is enabled by default in the SDK. Queue SOS triggers locally if offline — sync automatically when connection is restored.

---

## 7.4 Performance Targets

| Metric | Target |
|---|---|
| App cold start | Under 2.5 seconds with Hermes + eager critical screen loading |
| SOS alert dispatch | Under 3 seconds from button hold to SMS sent |
| Map screen render | Under 1 second to initial tiles visible |
| Firestore query — community feed | Under 500ms for first 20 results |
| Live location update latency | Under 200ms via Realtime Database |
| Screen transition animation | 60fps via Reanimated 3 running on UI thread |
| JavaScript bundle size | Under 4MB in production build |

---

# 8. Testing Strategy (QA)

## 8.1 Testing Framework Stack

| Test Type | Tools | Coverage Target |
|---|---|---|
| Unit tests | Jest + React Native Testing Library | 80% for `services/`, `hooks/`, `utils/` |
| Component tests | React Native Testing Library | 70% for all screen components |
| Integration tests | Jest + Firebase Emulator Suite | 100% of Cloud Functions |
| E2E tests | Detox (iOS + Android) | 12 critical user flows (listed below) |
| Performance tests | Flipper + Firebase Performance | Automated against defined benchmarks |
| Security tests | OWASP ZAP + npm audit + Snyk | Zero high/critical vulnerabilities |

---

## 8.2 Mandatory E2E Test Scenarios (Detox)

All 12 scenarios must pass before any production release:

1. **SOS full flow:** Launch app → hold SOS button 3 seconds → verify countdown animation → verify SOS active screen → verify mock SMS sent → tap Resolve → verify status returns to safe.

2. **Authentication flow:** Fresh install → enter phone number → receive OTP → confirm OTP → verify routing to onboarding (new user) or home (returning user).

3. **Safe journey happy path:** Set destination → start journey → answer check-in prompt → approach destination → confirm arrival → verify journey marked complete.

4. **Missed check-in SOS trigger:** Start journey → do NOT respond to check-in prompt → wait 5 minutes → verify SOS triggers automatically with method "missed_checkin".

5. **Fake call flow:** Open Fake Call screen → set delay to "now" → tap trigger → background app → verify incoming call screen appears over lock screen → tap Answer → verify audio plays.

6. **Community incident report:** Open incident form → fill all fields → toggle anonymous → submit → verify success screen with community notification count → verify incident appears in feed.

7. **Offline SOS:** Enable airplane mode → hold SOS button → verify queued alert state → re-enable connection → verify SMS delivered to test number.

8. **Premium upgrade:** Tap any locked feature → verify upgrade screen appears → select monthly plan → simulate JazzCash payment → verify premium features unlock immediately.

9. **Stealth mode:** Enable in settings → background app → verify icon changed to Calculator → verify notification previews hidden on lock screen.

10. **Evidence recording:** Start recording → wait 10 seconds → stop → verify file appears in Evidence Vault with encrypted label and correct duration.

11. **Trusted circle management:** Add new contact → set priority order → verify priority numbers display correctly → delete a contact → verify removal and priority reorder.

12. **Location sharing:** Enable share location for 1 hour → verify sharing banner appears → manually stop sharing → verify banner dismissed and sharing flag cleared in Realtime Database.

---

## 8.3 Performance Testing Benchmarks

- **SOS dispatch load test:** Run `triggerSOS` Cloud Function 100 times in parallel. P95 latency must be under 2.5 seconds. P99 under 5 seconds. Zero failures.

- **Firestore read benchmark:** Community feed query with 10,000 seeded incidents (single city index). P95 must be under 300ms.

- **Realtime Database write benchmark:** GPS location update write. P95 must be under 100ms.

- **Bundle size regression:** Build size must not increase by more than 200KB between releases without explicit engineering lead approval.

- **Memory leak test:** Profile memory usage during a 30-minute active journey with GPS polling. Heap must stabilize after 5 minutes with no continuous growth.

---

# 9. DevOps & Deployment

## 9.1 Environment Strategy

| Environment | Firebase Project | Purpose |
|---|---|---|
| development | Local Firebase Emulator Suite | Feature development, unit testing |
| staging | safeher-staging | QA, E2E testing, UAT, partner demos |
| production | safeher-prod | Live users only |

Environment variables managed via `.env.development`, `.env.staging`, `.env.production` files. Use `react-native-config` to inject at build time. Never commit `.env` files. All secrets stored in GitHub Secrets for CI/CD access.

### Required Environment Variables

```
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
FIREBASE_DATABASE_URL=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM_NUMBER=
GOOGLE_MAPS_API_KEY=
STRIPE_PUBLISHABLE_KEY=
JAZZCASH_MERCHANT_ID=
JAZZCASH_PASSWORD=
EASYPAISA_STORE_ID=
```

---

## 9.2 CI/CD Pipeline (GitHub Actions)

All stages run sequentially. Any failure blocks the merge and triggers a Slack notification.

| Stage | Tool | Duration Target |
|---|---|---|
| 1. Lint | ESLint + Prettier | Under 2 minutes |
| 2. Type check | `tsc --noEmit` | Under 1 minute |
| 3. Unit tests | Jest with 80% threshold | Under 5 minutes |
| 4. Security audit | npm audit + Snyk | Under 3 minutes |
| 5. Integration tests | Jest + Firebase Emulator | Under 10 minutes |
| 6. E2E tests (staging only) | Detox on Bitrise cloud | Under 30 minutes |
| 7. Build | Expo EAS Build | Under 20 minutes |
| 8. Deploy backend | `firebase deploy` | Under 5 minutes |
| 9. Distribute | EAS Submit to TestFlight + Play Internal | Under 10 minutes |

**Branch strategy:** `main` → production deploy. `staging` → staging deploy. All feature branches require a passing CI run before PR can be merged.

---

## 9.3 Mobile App Release Process

**iOS release pipeline:**
Expo EAS Build → TestFlight Internal (1 day) → TestFlight External (2 days) → App Store submission → Apple review (1–3 days) → Phased rollout: 10% → 50% → 100% over 7 days.

**Android release pipeline:**
Expo EAS Build → Play Internal track → Play Alpha (2 days) → Play Beta (3 days) → Production phased rollout: 10% → 100% over 7 days.

**Version naming:** Semantic versioning `MAJOR.MINOR.PATCH`. Hotfixes increment PATCH. Monthly sprints increment MINOR. Major redesigns increment MAJOR.

---

## 9.4 Rollback Procedures

| Component | Procedure | Target Time |
|---|---|---|
| Cloud Functions | `firebase functions:delete` + redeploy previous Git tag | Under 15 minutes |
| Firestore rules | Git revert + `firebase deploy --only firestore:rules` | Under 5 minutes |
| iOS app | Pause phased rollout via App Store Connect | Immediate |
| Android app | Halt rollout via Google Play Console | Immediate |
| Database | Restore from PITR snapshot or daily export | Under 4 hours (requires data loss assessment) |

---

# 10. Monitoring & Logging

## 10.1 Monitoring Stack

| Tool | Purpose |
|---|---|
| Firebase Crashlytics | Real-time crash reporting for iOS and Android. Non-fatal error logging for caught exceptions. |
| Firebase Performance | App start time, network request latency, screen render time. Custom traces for the SOS dispatch flow. |
| Firebase Analytics | User funnel tracking, feature adoption rates, retention cohort analysis. No PII in event parameters. |
| Cloud Monitoring (GCP) | Cloud Function execution time, error rate, memory usage. Alert policies connected to PagerDuty. |
| Uptime Checks (GCP) | Synthetic monitoring of critical Cloud Function endpoints every 60 seconds. |

---

## 10.2 Alert Thresholds

| Condition | Severity | Action |
|---|---|---|
| App crash-free users rate below 99% | CRITICAL | Page on-call engineer via PagerDuty immediately |
| SOS Cloud Function error rate above 0.5% | CRITICAL | Page immediately — this is life-safety infrastructure |
| Cold start time above 4 seconds | WARNING | Slack notification, investigate in next sprint |
| Firestore read latency P95 above 1 second | WARNING | Check for missing indexes or runaway queries |
| Cloud Function execution above 5 seconds | WARNING | Potential timeout risk, optimize immediately |
| Storage bucket above 80% capacity | WARNING | Plan storage tier upgrade |
| Twilio SMS delivery rate below 95% | ERROR | Check Twilio dashboard for carrier-level issues |

---

## 10.3 Custom Analytics Events

All critical user interactions instrumented with Firebase Analytics. No PII in any event parameter.

| Event Name | Parameters |
|---|---|
| `sos_triggered` | `{ method, silentMode, hasActiveJourney }` |
| `sos_cancelled` | `{ timeBeforeCancel, method }` |
| `journey_started` | `{ durationMinutes, checkInInterval }` |
| `journey_completed` | `{ durationActualMinutes, checkInsCompleted }` |
| `checkin_missed` | `{ journeyId_hash, minutesOverdue }` |
| `fake_call_triggered` | `{ delaySeconds, callerCustomized }` |
| `incident_reported` | `{ type, isAnonymous, hasMedia }` |
| `premium_upgrade_started` | `{ plan, paymentMethod, sourceScreen }` |
| `premium_upgrade_completed` | `{ plan, paymentMethod }` |
| `stealth_mode_enabled` | No parameters |
| `location_sharing_started` | `{ durationHours }` |
| `evidence_recorded` | `{ type, durationSeconds }` |

---

# 11. User Experience (UX/UI)

## 11.1 Design System Specifications

Design token source of truth: `src/theme/tokens.ts`. All components import tokens — zero hardcoded color or spacing values in any component file.

### Color Tokens

| Token | Hex | Usage |
|---|---|---|
| primary | #C2185B | Primary brand, main CTAs |
| primaryDark | #880E4F | Pressed states, active indicators |
| primaryLight | #FCE4EC | Blush backgrounds, tinted surfaces |
| teal | #00897B | Success states, safe confirmations |
| danger | #D32F2F | SOS button, danger alerts |
| warning | #F57C00 | Caution states, missed check-ins |
| safe | #388E3C | Arrived safe, all-clear states |
| surface | #FAFAFA | App background |
| card | #FFFFFF | Card surfaces |
| textPrimary | #1A1A1A | Main body text |
| textSecondary | #6B6B6B | Supporting text, captions |
| border | #E0E0E0 | Dividers, input borders |

### Typography Scale

| Style | Size | Weight | Usage |
|---|---|---|---|
| h1 | 24sp | 700 | Screen titles |
| h2 | 20sp | 600 | Section headers |
| h3 | 16sp | 600 | Card titles |
| body | 14sp | 400 | Body text |
| caption | 12sp | 400 | Secondary labels |
| label | 11sp | 500 | Uppercase micro-labels, badges |

### Component Specifications

- **Buttons:** Minimum 48dp height for all interactive elements. Primary: rose fill, white text, 12dp radius. Secondary: white fill, rose border. Destructive: danger red fill.

- **Cards:** White background, 1px `#E0E0E0` border, 16dp radius, 16dp internal padding.

- **Input fields:** 48dp height, 8dp radius, `#E0E0E0` border, rose focus ring.

- **SOS Button:** 96dp diameter. Rose gradient fill (`#C2185B` center to `#880E4F` edge). White "SOS" label at 18sp/700 weight. Permanent pulse animation ring at 0.8s ease-in-out infinite. Hold gesture fills ring clockwise over 3 seconds via Reanimated 3 shared values.

---

## 11.2 Accessibility Requirements

SafeHer must meet WCAG 2.1 AA for all screens. Safety-critical elements — SOS button, check-in prompt — must meet AAA.

- **Touch targets:** Minimum 48×48dp for all interactive elements without exception. SOS button: 96dp diameter.

- **Color contrast:** All text on white backgrounds must achieve a minimum 4.5:1 contrast ratio. Primary rose `#C2185B` on white achieves 5.1:1 (passes AA).

- **Screen reader support:** All interactive elements must have `accessibilityLabel` props. SOS button: `accessibilityLabel="Emergency SOS button. Hold for 3 seconds to send alert."` with `accessibilityRole="button"`.

- **Font scaling:** UI must not break at iOS Dynamic Type "Accessibility XL" size. Use relative units (sp) not fixed pixels for all text rendering.

- **Haptic feedback:** SOS trigger and missed check-in alerts use heavy haptic impact. Confirmations (arrive safe, check-in accepted) use light haptic. Never rely on sound alone — some users have silent mode enabled.

---

## 11.3 Critical User Flows

### Flow A — SOS Trigger (target: under 5 seconds, eyes-free capable)

Home screen → Hold floating SOS button → Ring animation fills clockwise over 3 seconds → Countdown "3, 2, 1" displayed → SOS Active screen slides up → Large CANCEL button visible at all times → Alert fires automatically at 0 if not cancelled → Contacts Notified confirmation screen with names shown.

### Flow B — Safe Journey (target: 45-second setup)

Journey tab → Tap "Start new journey" → Type destination (autocomplete from Google Places) → Select check-in interval (5/10/15 min) → Tap "Start" → Journey active screen with route map → Check-in banner appears at each interval → Tap "I'm safe" → Repeat until arrival → "Confirm arrival" prompt appears when within 200m → Tap Confirm → Journey complete screen with green animation.

### Flow C — Fake Call (target: under 10 seconds)

Drawer → Fake Call → Set delay (now/30s/1min/2min) → Customize caller name if desired → Tap "Call me now" → User backgrounds the app → Incoming call screen slides over lock screen with ringtone → Tap Answer → Pre-recorded audio plays through earpiece.

### Flow D — Stealth Exit (domestic abuse scenario)

Any screen → Triple-tap the SafeHer logo in the header → App immediately presents a blank white screen with a calculator UI → All navigation hidden → App appears to any observer as a calculator app.

---

# 12. Maintenance & Continuous Improvement

## 12.1 Code Maintenance Guidelines

- Every PR requires a review from at least one other engineer. PRs adding safety-critical code (SOS flow, authentication) require two reviews.

- No PR merges with failing tests or TypeScript errors. The CI pipeline enforces this without exceptions.

- Maximum function length: 50 lines. Functions exceeding this must be refactored before merging.

- All Cloud Functions must have JSDoc comments explaining the business logic, not just the code.

---

## 12.2 Dependency Update Strategy

- Run `npm audit` weekly via automated CI job. Fix critical and high severity vulnerabilities within 48 hours. Moderate severity: next sprint.

- **Expo SDK:** Upgrade once per quarter following the Expo LTS release. Never upgrade within 2 weeks before a major feature release or App Store submission.

- **React Native:** Upgrade major versions only after a 30-day community soak period post-release. Monitor RN community Discord and GitHub for breaking changes.

- **Firebase SDKs:** Stay within 1 major version of the latest release. Review Firebase release notes carefully before each upgrade — breaking changes are rare but do occur.

---

## 12.3 Technical Debt Management

- Every sprint allocates 20% of engineering capacity to technical debt items.

- All tech debt tracked as GitHub Issues with the label `tech-debt` and a severity tag (`low`, `medium`, `high`).

- Any PR that introduces a known shortcut must include a link to the corresponding GitHub Issue for the debt item in the PR description.

- Quarterly debt review: Engineering lead reviews all open tech-debt issues and prioritizes the top 5 for the following quarter.

---

## 12.4 Post-Launch Support Plan

| Phase | Timeline | Protocol |
|---|---|---|
| Hypercare | Weeks 1–4 | Daily Crashlytics review. 24-hour response to P0 issues. Weekly release cadence for critical bug fixes. |
| Stabilization | Months 2–3 | Weekly crash review. Bi-weekly releases. Feature flag rollout for Phase 2 features begins. |
| Normal operations | Month 4+ | Bi-weekly crash review. Monthly release cadence. Quarterly security audits. Annual OWASP penetration test. |

---

# 13. Implementation Roadmap — Phase 1: Frontend

> **INSTRUCTION TO ANTIGRAVITY:** Execute phases strictly in order. Complete all deliverables in each step before beginning the next. The Frontend First approach means all UI screens and mock data must be functional before any Firebase backend work begins. API contracts defined in this document are binding — the backend must satisfy these contracts exactly. The frontend code requires zero changes when the backend is swapped in — only the service layer files change.

**Duration estimate:** 6–8 weeks.
**Dependency:** None — this is the starting point.
**Goal:** A fully navigable, fully interactive React Native application using mock/local data only. Every screen complete. Every interaction functional. Zero Firebase calls. API contracts defined as TypeScript interfaces in `src/types/`.

---

## Phase 1, Step 1: Project Initialization

**Deliverable:** A runnable React Native project on iOS simulator and Android emulator with full toolchain configured.

**Tasks:**

- Initialize project: `npx create-expo-app SafeHer --template expo-template-blank-typescript`

- Install core runtime dependencies: `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/drawer`, `@react-navigation/native-stack`, `react-native-safe-area-context`, `react-native-screens`, `react-native-gesture-handler`, `react-native-reanimated`

- Install dev dependencies: `jest`, `@testing-library/react-native`, `eslint`, `@typescript-eslint/parser`, `prettier`, `husky`

- Create the full directory structure under `src/` as specified in Appendix A

- Create `tsconfig.json` with `strict: true` and path aliases `@/*` mapping to `src/*`

- Configure `.eslintrc.js` with `@typescript-eslint/recommended`, `eslint-plugin-react-native`, and `eslint-plugin-react-hooks`

- Configure Husky: pre-commit hook must run `eslint`, `tsc --noEmit`, and `jest --passWithNoTests`

> **DECISION POINT — State Management:** Use React Context API for global state (auth, user profile, SOS status, location). Use Zustand for feature-specific state (journey, community feed). Redux is overkill for this application's complexity. Context + Zustand provides 80% of Redux's benefit with 20% of the boilerplate. This decision is final for Phase 1.

---

## Phase 1, Step 2: Theme & Design System

**Deliverable:** `src/theme/` directory fully implemented. All components import from theme. Zero hardcoded values in component files.

**Tasks:**

- Create `src/theme/tokens.ts` with all color, spacing, typography, and radius values from Section 11.1

- Create `src/theme/ThemeProvider.tsx` wrapping the app with a `ThemeContext` providing the token object

- Create `src/components/ui/` base component library with these components, each with full TypeScript props interfaces and `accessibilityLabel`/`accessibilityRole` props: `Button` (primary/secondary/danger/ghost variants), `Text` (h1/h2/h3/body/caption/label variants), `Card`, `Input`, `Badge`, `Avatar`, `Modal`, `Toast`, `BottomSheet`, `SafeAreaWrapper`

- Each component must handle haptic feedback (via `expo-haptics`) where specified in the UX section

---

## Phase 1, Step 3: Navigation Architecture

**Deliverable:** Full navigation tree implemented. Every screen is reachable via normal UI interactions. No screen shows blank or placeholder content.

**Tasks:**

- Create `src/navigation/AuthNavigator.tsx`: Stack containing `PhoneInputScreen`, `OTPVerificationScreen`, `OnboardingScreen`, `EmergencyContactSetupScreen`

- Create `src/navigation/AppNavigator.tsx`: `DrawerNavigator` wrapping `BottomTabNavigator`

- Configure `BottomTabNavigator` with 5 tabs: Home (shield icon), Map (map-pin), Journey (route), Community (globe), Profile (user)

- Configure `DrawerNavigator` with items: Support Hub, Evidence Vault, Incident Report, Fake Call, Settings, Premium Upgrade. Each with icon and new-alert badge.

- Create `src/navigation/RootNavigator.tsx`: Switches between `AuthNavigator` and `AppNavigator` based on `AuthContext.isAuthenticated`. Phase 1: defaults to `AppNavigator` to allow UI development.

- Create the floating SOS button as a standalone overlay component positioned absolutely above the tab bar using `SafeAreaView`. Must be visible on every `AppNavigator` screen without exception.

- Configure screen transitions: default slide-right for forward navigation. SOS Active screen uses modal presentation (slides up from bottom).

---

## Phase 1, Step 4: Mock Data & Service Layer Interfaces

**Deliverable:** Complete mock data set and TypeScript service interfaces. These interfaces are the contract the backend team must satisfy exactly.

**Tasks:**

- Create `src/types/index.ts`: Export all interfaces from Section 5.1 — `UserDocument`, `TrustedContactDocument`, `JourneyDocument`, `IncidentDocument`, `EvidenceDocument`, `SOSEventDocument`, `LiveLocationNode`

- Create `src/types/api.ts`: Export all Cloud Function request and response interfaces from Section 6.2

- Create `src/types/navigation.ts`: All `NavigatorParamList` types for type-safe navigation throughout the app

- Create `src/mocks/user.mock.ts`: Aisha Malik profile with 3 trusted contacts using Pakistani phone numbers and realistic Lahore addresses

- Create `src/mocks/incidents.mock.ts`: 6 Lahore incidents covering harassment, unsafe road, stalking (urgent), safe spot, and two additional types

- Create `src/mocks/journeys.mock.ts`: 2 completed journeys (Packages Mall, Liberty Market) with realistic durations and route data

- Create `src/services/interfaces.ts`: TypeScript interfaces for all service methods — `IAuthService`, `IUserService`, `ISOSService`, `IJourneyService`, `IIncidentService`, `IEvidenceService`, `ILocationService`

- Create `src/services/mock/`: Mock implementations of all service interfaces using the mock data above. These are replaced by Firebase implementations in Phase 2. The replacement must be transparent to all callers.

---

## Phase 1, Step 5: Authentication Screens

**Deliverable:** Complete authentication flow navigable end-to-end. Mock OTP: `123456` accepts any phone number for development.

**Tasks:**

- `PhoneInputScreen`: Country code picker defaulting to +92, phone input with Pakistani carrier format validation (10 digits after country code), animated "Continue" button that activates when format is valid

- `OTPVerificationScreen`: 6-digit OTP input with auto-advance between digit fields, 60-second resend countdown timer, "Verify" button, back navigation to phone input

- `OnboardingScreen`: 3-slide carousel (Safety Features overview, Trusted Circle explanation, Privacy Promise). Swipeable. Skip button in top-right. "Get Started" primary CTA on slide 3.

- `EmergencyContactSetupScreen`: Add minimum 3 contacts from phone contacts picker or manual entry. Drag-to-reorder for priority assignment. Priority numbers shown (1, 2, 3). "Start Using SafeHer" button activates only when 3+ contacts added.

- Create `AuthContext` with `useAuth()` hook returning `{ user, isAuthenticated, login(), logout(), isLoading }`. Phase 1 implementation: `login()` accepts any phone number and validates OTP `123456`.

---

## Phase 1, Step 6: Home Screen

**Deliverable:** Fully interactive home screen with all 6 primary components functional and animated.

**Tasks:**

- **Safety status indicator:** Animated colored banner at top of screen. Green = safe, orange = caution, red = danger. Driven by `SOSContext.safetyLevel` state.

- **SOS Panic Button:** 96dp rose circle with permanent pulse ring animation via Reanimated 3 `useSharedValue`. Hold gesture using `LongPressGestureHandler`: ring fills clockwise over exactly 3 seconds using `withTiming`. At 3 seconds: call `SOSContext.triggerSOS()`. If released before 3 seconds: ring reverses using `withSpring`. Large CANCEL button appears during the countdown and remains until alert fires.

- **Quick action grid:** 4 tiles — Start Journey (navigates to JourneyScreen), Fake Call (navigates to FakeCallScreen), Share Location (opens `LocationSharingBottomSheet`), Report Incident (navigates to IncidentReportScreen)

- **Area safety score:** Animated circular progress ring using Reanimated 3. Score 0–100 with color coding: 80–100 green, 60–79 amber, below 60 red. Animates from 0 to mock score value on screen mount. Tapping opens an explanation modal.

- **Trusted circle:** Horizontal `FlatList` of avatar circles showing initials, online/offline indicator dot, and an "I'm safe" ping button per contact. "Add contact" cell at end — shows premium gate for contacts 4 and above.

- **Activity feed:** `FlatList` of last 5 events (SOS triggered, journey completed, incident reported, location shared). Each item is tappable for detail.

---

## Phase 1, Step 7: SOS Active Screen

**Deliverable:** SOS trigger flow functional end-to-end using mock services.

**Tasks:**

- Full-screen danger red background with white "SOS ACTIVE" header text. Pulsing whole-screen animation.

- Countdown display: "3... 2... 1... Alerting contacts" transitioning to "Contacting 3 people" with contact names and phone numbers shown.

- Nearest police station card: Mock "Gulberg Police Station, 1.2 km" with a tap-to-call button.

- Women's Helpline 1099 button: Large, prominent green button — always visible.

- Live location share status: "Sharing your location with Ammi, Zara, Sana" with animated sharing indicator.

- RESOLVE button: Large white button at bottom. Shows a confirmation dialog ("Are you safe?") before resolving. On confirmation: returns to Home screen with green "You're safe" safety status.

- Create `SOSContext` with `{ isActive, triggerSOS(), cancelSOS(), resolveSOSEvent(), activeEventId }`.

---

## Phase 1, Step 8: Map & Location Screens

**Deliverable:** Interactive map screen with all location features functional using mock coordinates.

**Tasks:**

- Install `react-native-maps`. Configure `MapView` centered on Lahore coordinates (31.5204, 74.3587) as default.

- User location: Pink pulsing dot. Request `expo-location` permission on first screen visit with a clear explanation dialog.

- Trusted contacts: Blue dots placed at mock positions within 5km of user.

- Share location bottom sheet: Three duration options (1 hour, 4 hours, Until I stop). Shows "Sharing active" state when toggled on.

- Geofence drawing: Long-press map to drop pin, radius slider appears, Save Geofence button.

- Following detection mode (premium-gated): Mock orange dot 200 meters behind user. Warning banner at top. Three action buttons: Call contact, Call police, Share live location.

- Community incidents overlay: Colored map markers by incident type. Tap any marker to see an incident summary card.

---

## Phase 1, Step 9: Safe Journey Screen

**Deliverable:** Complete journey flow from start to arrival confirmation, all states functional.

**Tasks:**

- Destination input with autocomplete (mock: hardcoded list of 10 Lahore locations as suggestions)

- ETA estimate display (mock: calculate based on distance at 30 km/h)

- Check-in interval segmented control: 5 / 10 / 15 min

- Active journey view: Map with simulated route polyline, countdown timer to next check-in, "I'm safe" button, "Cancel journey" button

- Check-in prompt overlay: Full-screen modal with 15-second auto-SOS countdown ring. "I'm Safe" button dismisses. Countdown ring animates using Reanimated 3.

- Arrival confirmation: Triggered when user taps "I've arrived" or when mock location reaches within 200m of destination. Green success animation.

- Journey history list: Below "Start Journey" button. 2 mock past journeys with status badges (Arrived Safe in green).

---

## Phase 1, Step 10: Remaining Screens

**Deliverable:** All remaining screens fully designed and functional. No placeholder content anywhere in the app.

**Fake Call Screen:** Delay picker (Now / 30s / 1 min / 2 min), caller name and number inputs (pre-filled with "Ammi"), trigger button. Incoming call overlay implemented as a full-screen modal that covers the status bar.

**Trusted Circle Screen:** Contact list with priority numbers and drag-to-reorder. Add, edit, and delete functionality. Invite button. Premium gate shown for contact slots 4 through 10.

**Safe Route Planner:** Origin and destination inputs. Three mock route cards with safety scores (92/100, 74/100, 61/100) and distance/time labels. Crime heatmap toggle (premium-gated). Safe spots list below the routes.

**Evidence Vault:** Record toggle with blinking red dot and elapsed time counter when active. Mock file list with 3 entries showing timestamp, location, duration, file size, and encrypted lock icon. Storage meter showing 234MB of 500MB used.

**Incident Report Form:** Incident type selection chips, description textarea, location field auto-filled with current area, anonymous toggle, photo attach button (mock). Submit triggers a loading state then a success screen showing "Report shared with 847 women in your area."

**Community Feed:** 6 mock Lahore incidents rendered as feed cards. Filter bar (All / Urgent / Safe Spots). Urgent incidents shown with red background. Safe spots shown with green background. Helpful reaction button with count.

**Support Hub:** Pakistan helpline cards (1099, 1122, 15, 115) with green Call buttons. Legal rights accordion FAQ with 3 items. Self-defense tip cards. Crisis AI chat button (placeholder for Phase 3 feature).

**Settings:** All toggle switches functional (updating Context state). Language toggle switches all visible strings between English and Urdu. Stealth mode toggle changes the app's header title to "Calculator." PIN setup flow implemented as a modal. Data & privacy section. Logout with confirmation.

**Premium Upgrade Screen:** Feature comparison table (Free vs Premium). Monthly Rs. 499 and Annual Rs. 3,999 (Save 33%) with "Most Popular" badge on annual. 7-day free trial CTA button. Payment method icon row showing JazzCash, Easypaisa, credit card, Google Pay.

**Profile Screen:** Edit name and profile photo. Blood group and medical notes fields. Account deletion option with a multi-step confirmation.

---

> **PHASE 1 COMPLETE CRITERIA:** Every screen is navigable. Every button performs an action. All SOS flows (trigger, countdown, active, resolve) functional with mock services. All 12 E2E test scenarios pass with mock data. Zero TypeScript errors in strict mode. Zero ESLint errors. Bundle size under 4MB.

---

# 14. Implementation Roadmap — Phase 2: Backend

**Duration estimate:** 4–6 weeks.
**Dependency:** Phase 1 complete and all 12 E2E tests passing.
**Goal:** Replace all mock service implementations with real Firebase SDK calls. Implement all Cloud Functions. Configure all security rules. The frontend code requires zero changes — only `src/services/firebase/` files replace `src/services/mock/` files.

---

## Phase 2, Step 1: Firebase Project Setup

**Deliverable:** Firebase projects configured for staging and production. Local Firebase Emulator running all required services.

**Tasks:**

- Create Firebase projects `safeher-staging` and `safeher-prod` in Firebase Console

- Enable in both projects: Authentication (Phone provider), Firestore, Realtime Database, Cloud Storage, Cloud Functions (Node.js 20), Firebase Performance, Crashlytics, FCM

- Install Firebase CLI: `npm install -g firebase-tools` and run `firebase login`

- Initialize: `firebase init` selecting Functions, Firestore, Storage, Realtime Database, and Emulators

- Configure `firebase.json` and `.firebaserc` with project aliases for staging and production

- Verify all emulators start cleanly: `firebase emulators:start`

- Create `src/config/firebase.config.ts` initializing all Firebase services (Auth, Firestore, Realtime DB, Storage, Functions) with environment variable injection via `react-native-config`

- Configure Functions project in `functions/` with TypeScript, Node.js 20 runtime, and ESLint

---

## Phase 2, Step 2: Firebase Authentication Implementation

**Deliverable:** OTP phone authentication working on staging with real Twilio SMS delivery.

**Tasks:**

- Implement `src/services/firebase/auth.service.ts` replacing `src/services/mock/auth.service.ts`. It must satisfy the same `IAuthService` interface exactly.

- `sendOTP(phone)`: calls `signInWithPhoneNumber(auth, phone, recaptchaVerifier)`. Use `FirebaseRecaptchaVerifierModal` from `expo-firebase-recaptcha` for React Native.

- `verifyOTP(confirmationResult, otp)`: calls `confirmationResult.confirm(otp)`. Returns `UserCredential` on success.

- `onAuthStateChanged(callback)`: Sets up Firebase auth state listener. Calls callback with `User | null`.

- Configure `auth.onIdTokenChanged()` listener to store the refresh token in React Native Keychain — never AsyncStorage.

- Add test phone numbers in Firebase Console for the staging project: `+92 300 0000001` with OTP `123456` and `+92 300 0000002` with OTP `123456` for automated E2E testing.

---

## Phase 2, Step 3: Firestore User Service

**Deliverable:** User profile and trusted contacts CRUD working against live Firestore in staging.

**Tasks:**

- Implement `src/services/firebase/user.service.ts` satisfying `IUserService` interface

- `createUser(uid, data)`: `setDoc` with `serverTimestamp()` for `createdAt`

- `getUser(uid)`: `getDoc` with typed conversion to `UserDocument`

- `updateUser(uid, data)`: `updateDoc` with partial update support

- `subscribeToUser(uid, callback)`: `onSnapshot` listener returning unsubscribe function. Must be called in `useEffect` with cleanup.

- `getTrustedContacts(uid)`: `getDocs` on subcollection ordered by `priority ASC`. Returns `TrustedContactDocument[]`

- `addTrustedContact(uid, contact)`: Check contact count against plan limit before writing. Free tier: max 3. Premium: max 10. Return `HttpsError('permission-denied')` if limit exceeded.

- `updateContactPriorities(uid, priorityMap)`: Batch write to update all contact priorities atomically after reorder.

---

## Phase 2, Step 4: Realtime Database — Live Location

**Deliverable:** Live GPS coordinates writing to Realtime Database. Trusted contacts can read permitted users' locations in real time.

**Tasks:**

- Implement `src/services/firebase/location.service.ts` satisfying `ILocationService` interface

- `startLocationSharing(uid, durationHours)`: Set `isSharing: true`, `sharingUntil: Date.now() + durationMs` in RTDB `/locations/{uid}`

- `stopLocationSharing(uid)`: Set `isSharing: false` and clear coordinate fields

- `updateLocation(uid, coords)`: `set(ref(rtdb, 'locations/' + uid), payload)`. Called every 30s during journey mode, every 5s during active SOS.

- `subscribeToContactLocation(contactUid, callback)`: `onValue` listener on `/locations/{contactUid}`. Verify `isSharing === true` client-side before rendering the contact's position.

- Implement Cloud Function `cleanupExpiredLocations`: Scheduled daily via Cloud Scheduler. Queries and deletes Realtime Database nodes where `sharingUntil < Date.now()`.

---

## Phase 2, Step 5: Cloud Functions — SOS Dispatch

**Deliverable:** `triggerSOS` Cloud Function deployed to staging. Twilio SMS delivered to test numbers. P95 latency confirmed under 2.5 seconds.

**Tasks:**

- Create `functions/src/sos/triggerSOS.ts` as a TypeScript HTTPS callable function

- Install in `functions/`: `twilio`, `@googlemaps/google-maps-services-js`, `firebase-admin`, `firebase-functions`

- Implement full execution logic as described in Section 6.2

- Store Twilio credentials in Firebase Functions config: `firebase functions:config:set twilio.sid='...' twilio.token='...' twilio.from='...'`

- Write Jest integration tests for the function running against Firebase Emulator. Mock Twilio with `jest.mock('twilio')`. Test cases: successful dispatch, contact list empty, location reverse-geocode failure, Twilio delivery failure.

- Deploy to staging: `firebase deploy --only functions:triggerSOS --project safeher-staging`

- Run load test: 100 concurrent invocations via `firebase-functions-test`. Confirm P95 under 2.5 seconds.

---

## Phase 2, Step 6: Cloud Functions — Journey & Check-in

**Deliverable:** All journey lifecycle functions deployed and tested end-to-end.

**Tasks:**

- Implement `startJourney` function: Creates journey document, generates UUID share token, schedules first check-in via Cloud Tasks.

- Implement `processCheckIn` function: Updates `lastCheckIn`, checks proximity to destination, reschedules next check-in via Cloud Tasks. If 5 minutes overdue: calls `triggerSOS` internally with `triggerMethod: 'missed_checkin'`.

- Implement `completeJourney` function: Cancels all pending Cloud Tasks for the journey, updates status to `arrived`, sends "arrived safe" FCM push to trusted contacts.

- Implement `cancelJourney` function: Cancels Cloud Tasks, updates status to `cancelled`.

- Deploy all 4 functions to staging. Run the "missed check-in SOS trigger" E2E test against staging.

---

## Phase 2, Step 7: Cloud Functions — Incidents & Evidence

**Deliverable:** Community incident reporting and evidence vault backend fully operational.

**Tasks:**

- Implement `reportIncident` function: Server-side validation (description length, type enum). Verify media file ownership in Storage before writing URLs to Firestore. Reverse-geocode coordinates. Set `expiresAt` to 30 days from submission.

- Implement `markHelpful` function: Uses Firestore transaction to atomically increment `helpfulCount`. Prevents duplicate reactions by writing a reaction document per `(incidentId, uid)` pair.

- Implement `processEvidenceUpload` Storage trigger: Fires on `storage/object/finalize` for files in the `/evidence/` path. Verifies file ownership, updates the corresponding `evidence/{uid}/files/{fileId}` Firestore document with confirmed metadata.

- Implement `scheduledIncidentCleanup`: Cloud Scheduler daily function. Deletes Firestore incident documents where `expiresAt` is in the past.

---

## Phase 2, Step 8: Cloud Functions — Subscriptions & Payments

**Deliverable:** Full payment flow operational in Stripe test mode and JazzCash sandbox.

**Tasks:**

- Implement `createSubscription` function for Stripe: Create Stripe customer and subscription using `stripe` Node.js SDK. On success, update `role` to `premium_user` and set `subscriptionExpiry` in Firestore user document.

- Implement `createJazzCashPayment` and `createEasypaisaPayment` using their respective REST APIs and sandbox credentials.

- Implement `handleStripeWebhook`: HTTPS endpoint (not callable function) handling `customer.subscription.renewed`, `customer.subscription.deleted`, and `invoice.payment_failed` events. Verify webhook signature using Stripe SDK.

- Implement `scheduledSubscriptionDowngrade`: Cloud Scheduler runs daily. Finds all users with `subscriptionExpiry < now()` and role `premium_user`. Downgrades role to `user` in batch.

---

## Phase 2, Step 9: Security Rules & Indexes Deployment

**Deliverable:** All security rules and composite indexes deployed to staging. Rules manually verified using Firebase Console Rules Playground.

**Tasks:**

- Deploy Firestore rules from Section 4.3: `firebase deploy --only firestore:rules`

- Deploy Storage rules from Section 4.3: `firebase deploy --only storage`

- Deploy Realtime Database rules from Section 4.3: `firebase deploy --only database`

- Create `firestore.indexes.json` with all composite indexes from Section 5.2. Deploy: `firebase deploy --only firestore:indexes`

- Verify each security rule using Firebase Console Rules Playground with these test cases: own read (should allow), other user read (should deny), unauthenticated read (should deny), admin write (should allow), premium action by free user (should deny).

---

## Phase 2, Step 10: Firebase Service Layer Replacement

**Deliverable:** All mock service implementations replaced by Firebase implementations. Frontend behavior identical to Phase 1 — only the data source changes.

**Tasks:**

- For each file in `src/services/mock/`, create a corresponding Firebase implementation in `src/services/firebase/` that satisfies the same TypeScript interface.

- Update `src/services/index.ts`: In non-test environments, export Firebase implementations. In `NODE_ENV=test`, continue exporting mock implementations.

- Wrap all Firebase SDK calls in `try/catch`. Map Firebase errors to a standardized `AppError` type with user-friendly message strings.

- Implement offline state handling: Show "Saving..." pending state on UI during Firestore writes. When connection is restored, Firestore SDK automatically flushes the offline write queue.

---

> **PHASE 2 COMPLETE CRITERIA:** All 12 E2E tests passing against the Firebase staging project. SOS P95 under 2.5 seconds confirmed via load test. Security rules verified with both allowed and denied access tests. All Cloud Functions deployed to staging. Subscription payment flow working end-to-end in Stripe test mode. Zero TypeScript errors in functions project.

---

# 15. Implementation Roadmap — Phase 3: Integration & Testing

**Duration estimate:** 2–3 weeks.
**Dependency:** Phase 1 and Phase 2 both complete.

---

## Phase 3, Step 1: End-to-End Integration Testing

**Tasks:**

- Run all 12 Detox E2E test scenarios against the Firebase staging project (not the emulator)

- Integration test — SOS chain: Trigger SOS → verify Twilio SMS delivered to test number → verify FCM push received → verify contact notification screen appears. Measure total time from button hold to SMS delivery.

- Integration test — Missed check-in chain: Start journey → do not respond to check-in → wait 5 minutes → verify auto-SOS triggers → verify trusted contacts notified.

- Integration test — Evidence chain: Start recording in Evidence Vault → verify file uploads to Firebase Storage → verify metadata document created in Firestore → verify file appears in Vault UI with correct metadata.

- Integration test — Payment chain: Complete premium upgrade with Stripe test card → verify webhook fires → verify user role updates to `premium_user` → verify premium features unlock without app restart.

---

## Phase 3, Step 2: Performance Testing

**Tasks:**

- Load test `triggerSOS`: 100 concurrent calls. Confirm P95 under 2.5 seconds. Confirm zero failures.

- Load test community feed: Seed 10,000 incidents in staging Firestore. Confirm feed query returns in under 500ms using `firebase-admin` seeding script.

- Cold start measurement: Test on iPhone 12 (iOS 16) and Samsung Galaxy A32 (Android 12). Target under 2.5 seconds. Profile using Flipper.

- Memory leak test: Run active journey simulation for 30 minutes. Monitor heap usage via Flipper's Memory Profiler. Heap must stabilize — no continuous growth after the first 5 minutes.

- Bundle size verification: Confirm production bundle is under 4MB using `source-map-explorer`.

---

## Phase 3, Step 3: Security Testing

**Tasks:**

- Run OWASP ZAP baseline scan against all deployed Cloud Function HTTPS endpoints in staging.

- Manual penetration test: Authenticate as User A. Attempt to read User B's Firestore documents using User A's valid token. All attempts must return `permission-denied`.

- Certificate pinning verification: Use Charles Proxy to intercept app traffic. App must refuse all connections when the proxy's certificate is presented.

- Run `npm audit --audit-level=high` in both the app and `functions/` directories. Zero critical or high severity vulnerabilities before production deployment.

- Verify stealth mode: Enable stealth mode, take a screenshot, check recent apps — confirm no SafeHer branding visible anywhere.

---

# 16. Implementation Roadmap — Phase 4: Deployment & Monitoring

**Duration estimate:** 1–2 weeks.
**Dependency:** Phase 3 complete with sign-off from QA lead.

---

## Phase 4, Step 1: Production Firebase Configuration

**Tasks:**

- Apply all Firestore security rules, indexes, and Cloud Functions from staging to the `safeher-prod` project. Do not copy any data.

- Enable Firebase App Check on `safeher-prod` using App Attest (iOS) and Play Integrity (Android). All production API calls require App Check tokens.

- Configure Firebase Alerts: Crashlytics alert when crash-free users rate drops below 99%. Performance alert when `triggerSOS` function execution exceeds 3 seconds.

- Upgrade `safeher-prod` Firebase project to Blaze (pay-as-you-go) plan. Configure billing budget alerts at $100, $500, and $1,000 monthly thresholds.

- Configure `safeher-prod` Cloud Functions to deploy in both `us-central1` and `asia-south1` regions.

---

## Phase 4, Step 2: CI/CD Pipeline Activation

**Tasks:**

- Configure all GitHub Actions workflow files as specified in Section 9.2

- Add all production environment variables to GitHub Secrets for the repository

- Activate EAS Build for production builds: `eas build --platform all --profile production`

- Configure Expo EAS Submit for automatic distribution to TestFlight and Google Play Internal Track after successful production builds on `main` branch

- Test the full pipeline with a trial PR merge to `staging` branch. Verify every stage runs and completes successfully.

---

## Phase 4, Step 3: Monitoring Dashboard Setup

**Tasks:**

- Firebase Console: Verify Crashlytics is receiving crashes. Send a test crash via the Firebase Test Lab.

- Cloud Monitoring: Create all alerting policies from Section 10.2 with the specified thresholds.

- Configure PagerDuty integration for CRITICAL severity alerts (SOS function errors, crash rate spike). Test by manually triggering a Cloud Monitoring alert.

- Configure Slack webhook for WARNING severity alerts. Verify messages appear in the designated engineering channel.

- Record baseline measurements on the first day of live traffic: Cold start time, SOS function P95, community feed P95. Store these in a shared spreadsheet as regression baselines.

---

## Phase 4, Step 4: App Store Submission

**Tasks:**

- **iOS App Store submission:** Category: Health & Fitness (primary), Utilities (secondary). Complete Privacy Nutrition Label declaring: precise location (required for SOS and journey), microphone (evidence recording). Required screenshot sizes: 6.7", 6.1", 5.5", iPad Pro 12.9". Include App Review notes explaining background location necessity and providing test account credentials.

- **Google Play submission:** Content rating: Everyone. Complete Data Safety section declaring background location usage. Submit to Internal track → Alpha → Beta → Production following the phased rollout schedule in Section 9.3.

- Both submissions require an accessible Privacy Policy URL. Create a hosted privacy policy page before submission.

---

> **PHASE 4 COMPLETE CRITERIA:** App live on App Store and Google Play. CI/CD pipeline deployed and tested end-to-end. All monitoring alerts verified with a live test trigger. Production Firebase security rules identical to staging. All 12 E2E tests passing against the production Firebase project. Baseline performance metrics recorded.

---

# 17. Appendix A: Complete File Structure

```
SafeHer/
├── src/
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── PhoneInputScreen.tsx
│   │   │   ├── OTPVerificationScreen.tsx
│   │   │   ├── OnboardingScreen.tsx
│   │   │   └── EmergencyContactSetupScreen.tsx
│   │   ├── main/
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── SOSActiveScreen.tsx
│   │   │   ├── MapScreen.tsx
│   │   │   ├── JourneyScreen.tsx
│   │   │   ├── CommunityFeedScreen.tsx
│   │   │   └── ProfileScreen.tsx
│   │   └── drawer/
│   │       ├── SupportHubScreen.tsx
│   │       ├── EvidenceVaultScreen.tsx
│   │       ├── IncidentReportScreen.tsx
│   │       ├── FakeCallScreen.tsx
│   │       ├── SafeRouteScreen.tsx
│   │       ├── TrustedCircleScreen.tsx
│   │       ├── SettingsScreen.tsx
│   │       └── PremiumUpgradeScreen.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── BottomSheet.tsx
│   │   │   └── SafeAreaWrapper.tsx
│   │   ├── sos/
│   │   │   ├── SOSButton.tsx
│   │   │   ├── SOSCountdown.tsx
│   │   │   └── SOSActiveOverlay.tsx
│   │   ├── map/
│   │   │   ├── LocationDot.tsx
│   │   │   ├── IncidentMarker.tsx
│   │   │   └── GeofenceDrawer.tsx
│   │   └── journey/
│   │       ├── CheckInPrompt.tsx
│   │       ├── JourneyCard.tsx
│   │       └── ArrivalConfirmation.tsx
│   ├── navigation/
│   │   ├── RootNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── AppNavigator.tsx
│   │   └── types.ts
│   ├── services/
│   │   ├── interfaces.ts
│   │   ├── index.ts
│   │   ├── mock/
│   │   │   ├── auth.service.ts
│   │   │   ├── user.service.ts
│   │   │   ├── sos.service.ts
│   │   │   ├── journey.service.ts
│   │   │   ├── incident.service.ts
│   │   │   ├── evidence.service.ts
│   │   │   └── location.service.ts
│   │   └── firebase/
│   │       ├── auth.service.ts
│   │       ├── user.service.ts
│   │       ├── sos.service.ts
│   │       ├── journey.service.ts
│   │       ├── incident.service.ts
│   │       ├── evidence.service.ts
│   │       └── location.service.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useLocation.ts
│   │   ├── useSOS.ts
│   │   ├── useJourney.ts
│   │   ├── useIncidents.ts
│   │   └── useEvidence.ts
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   ├── UserContext.tsx
│   │   ├── SOSContext.tsx
│   │   └── LocationContext.tsx
│   ├── types/
│   │   ├── index.ts
│   │   ├── api.ts
│   │   └── navigation.ts
│   ├── theme/
│   │   ├── tokens.ts
│   │   └── ThemeProvider.tsx
│   ├── utils/
│   │   ├── location.utils.ts
│   │   ├── phone.utils.ts
│   │   └── format.utils.ts
│   ├── mocks/
│   │   ├── user.mock.ts
│   │   ├── incidents.mock.ts
│   │   └── journeys.mock.ts
│   └── config/
│       └── firebase.config.ts
├── functions/
│   ├── src/
│   │   ├── sos/
│   │   │   └── triggerSOS.ts
│   │   ├── journey/
│   │   │   ├── startJourney.ts
│   │   │   ├── processCheckIn.ts
│   │   │   ├── completeJourney.ts
│   │   │   └── cancelJourney.ts
│   │   ├── incidents/
│   │   │   ├── reportIncident.ts
│   │   │   ├── markHelpful.ts
│   │   │   └── scheduledCleanup.ts
│   │   ├── subscriptions/
│   │   │   ├── createSubscription.ts
│   │   │   ├── handleStripeWebhook.ts
│   │   │   └── scheduledDowngrade.ts
│   │   ├── evidence/
│   │   │   └── processEvidenceUpload.ts
│   │   ├── location/
│   │   │   └── cleanupExpiredLocations.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── firestore.rules
├── storage.rules
├── database.rules.json
├── firestore.indexes.json
├── firebase.json
├── .firebaserc
├── app.json
├── tsconfig.json
├── .eslintrc.js
├── .prettierrc
├── .env.development
├── .env.staging
├── .env.production
├── .gitignore
└── package.json
```

---

# 18. Appendix B: Pakistan Helplines Reference

| Service | Number | Hours |
|---|---|---|
| Women's Helpline | 1099 | 24/7, free to call |
| Rescue (Emergency) | 1122 | 24/7 |
| Police | 15 | 24/7 |
| FIA Cyber Crime Wing | 9911 | Business hours |
| Edhi Foundation | 115 | 24/7 |
| Chhipa Welfare | 1020 | 24/7 |
| Rozan Counselling (Lahore) | 042-35761999 | Business hours |
| Dastak Shelter (Lahore) | 042-35761999 | 24/7 |
| AGHS Legal Aid Cell | 042-35761999 | Business hours |
| PAWLA (Pakistan Women Lawyers) | 051-9201672 | Business hours |

---

*SafeHer v1.0.0 | Confidential — Antigravity Internal Use Only | May 2026*

*End of Document*
