# Faber Mobile (`faber-mobile`)

> **Programming & Engineering Suite · 11 Skills** (1 router + 10 specialists)
> Mobile engineering: React Native performance, Flutter architecture, App Store & Play Store review prep, push notifications, offline sync, deep links, navigation, crash triage, and in-app purchases.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-mobile`](./skills/faber-mobile/SKILL.md) | Faber Mobile Router | Entry point that routes to the matching specialist skill |
| [`faber-rn-perf`](./skills/faber-rn-perf/SKILL.md) | React Native & Expo 60fps Performance Audit | Fixes janky lists, JS-thread drops, slow startup, and excess re-renders in React Native / Expo apps. |
| [`faber-flutter-arch`](./skills/faber-flutter-arch/SKILL.md) | Clean Flutter State, Widget-Tree & Rebuild Architecture | Structures scalable Flutter apps with crisp separation of UI, state (Riverpod/Bloc), repositories, and minimal rebuild scopes. |
| [`faber-appstore-prep`](./skills/faber-appstore-prep/SKILL.md) | Apple App Store Submission & Rejection-Prevention Checklist | Prevents common Apple App Review rejections (account deletion, privacy nutrition labels, demo login, IAP rules, metadata) before uploading. |
| [`faber-playstore-prep`](./skills/faber-playstore-prep/SKILL.md) | Google Play Console Release, Data Safety & Closed-Test Checklist | Navigates Google Play target-API requirements, Data Safety declarations, closed-testing gates, and staged rollouts cleanly. |
| [`faber-push-notif`](./skills/faber-push-notif/SKILL.md) | Reliable Push Notifications (FCM / APNs) & Permission UX | Designs high-opt-in permission priming, token refresh hygiene, rich notification payloads, and silent/data-message handling. |
| [`faber-offline-sync`](./skills/faber-offline-sync/SKILL.md) | Offline-First Local Storage, Sync Queue & Conflict Resolution | Builds mobile apps that stay fast in elevators/subways using local SQLite, optimistic mutations, and clean sync conflict rules. |
| [`faber-deep-link`](./skills/faber-deep-link/SKILL.md) | iOS Universal Links & Android App Links Setup & Debug | Configures `apple-app-site-association` (AASA), `assetlinks.json`, fallback web pages, and auth-redirect deep links cleanly. |
| [`faber-mobile-nav`](./skills/faber-mobile-nav/SKILL.md) | Thumb-Friendly Mobile Navigation, Modals & Back-Stack Design | Designs intuitive tab bars, nested stacks, Android back-button handling, keyboard avoidance, and safe-area insets. |
| [`faber-crash-triage`](./skills/faber-crash-triage/SKILL.md) | Mobile Crash, ANR & Symbolication Triage Workflow | Diagnoses production crashes, iOS dSYM / Android ProGuard symbolication, ANRs, and OOM kills systematically. |
| [`faber-iap-flow`](./skills/faber-iap-flow/SKILL.md) | Server-Verified In-App Purchases & Subscriptions Architecture | Implements App Store / Google Play subscriptions safely using server-side receipt/webhook verification, restore purchases, and grace periods. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-mobile`)
- **Local Installer:** Select `faber-mobile` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
