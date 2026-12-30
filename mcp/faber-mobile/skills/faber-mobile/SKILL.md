---
name: faber-mobile
description: Entry point and router for Faber Mobile (10 specialist skills) — Mobile engineering: React Native performance, Flutter architecture, App Store & Play Store review prep, push notifications, offline sync, deep links, navigation, crash triage, and in-app purchases.
---

# Faber Mobile Router (`faber-mobile`)

> **Category:** Programming & Engineering · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** 60/120fps frame budget (≤16.6ms / ≤8.3ms), Apple App Store Review Guidelines & Google Play Policy (`[VERIFY]` live requirements), offline-first safety.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Mobile engineering: React Native performance, Flutter architecture, App Store & Play Store review prep, push notifications, offline sync, deep links, navigation, crash triage, and in-app purchases.

- **Built for:** mobile engineers building and shipping smooth, offline-resilient iOS, Android, React Native, and Flutter apps.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-rn-perf` | React Native & Expo 60fps Performance Audit | Fixes janky lists, JS-thread drops, slow startup, and excess re-renders in React Native / Expo apps. |
| `faber-flutter-arch` | Clean Flutter State, Widget-Tree & Rebuild Architecture | Structures scalable Flutter apps with crisp separation of UI, state (Riverpod/Bloc), repositories, and minimal rebuild scopes. |
| `faber-appstore-prep` | Apple App Store Submission & Rejection-Prevention Checklist | Prevents common Apple App Review rejections (account deletion, privacy nutrition labels, demo login, IAP rules, metadata) before uploading. |
| `faber-playstore-prep` | Google Play Console Release, Data Safety & Closed-Test Checklist | Navigates Google Play target-API requirements, Data Safety declarations, closed-testing gates, and staged rollouts cleanly. |
| `faber-push-notif` | Reliable Push Notifications (FCM / APNs) & Permission UX | Designs high-opt-in permission priming, token refresh hygiene, rich notification payloads, and silent/data-message handling. |
| `faber-offline-sync` | Offline-First Local Storage, Sync Queue & Conflict Resolution | Builds mobile apps that stay fast in elevators/subways using local SQLite, optimistic mutations, and clean sync conflict rules. |
| `faber-deep-link` | iOS Universal Links & Android App Links Setup & Debug | Configures `apple-app-site-association` (AASA), `assetlinks.json`, fallback web pages, and auth-redirect deep links cleanly. |
| `faber-mobile-nav` | Thumb-Friendly Mobile Navigation, Modals & Back-Stack Design | Designs intuitive tab bars, nested stacks, Android back-button handling, keyboard avoidance, and safe-area insets. |
| `faber-crash-triage` | Mobile Crash, ANR & Symbolication Triage Workflow | Diagnoses production crashes, iOS dSYM / Android ProGuard symbolication, ANRs, and OOM kills systematically. |
| `faber-iap-flow` | Server-Verified In-App Purchases & Subscriptions Architecture | Implements App Store / Google Play subscriptions safely using server-side receipt/webhook verification, restore purchases, and grace periods. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-mobile` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Mobile task do you need?
1. `faber-rn-perf` — React Native & Expo 60fps Performance Audit
2. `faber-flutter-arch` — Clean Flutter State, Widget-Tree & Rebuild Architecture
3. `faber-appstore-prep` — Apple App Store Submission & Rejection-Prevention Checklist
4. `faber-playstore-prep` — Google Play Console Release, Data Safety & Closed-Test Checklist
5. `faber-push-notif` — Reliable Push Notifications (FCM / APNs) & Permission UX
6. `faber-offline-sync` — Offline-First Local Storage, Sync Queue & Conflict Resolution
7. `faber-deep-link` — iOS Universal Links & Android App Links Setup & Debug
8. `faber-mobile-nav` — Thumb-Friendly Mobile Navigation, Modals & Back-Stack Design
9. `faber-crash-triage` — Mobile Crash, ANR & Symbolication Triage Workflow
10. `faber-iap-flow` — Server-Verified In-App Purchases & Subscriptions Architecture
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-mobile` — *"Help me choose the right Faber Mobile skill. Ask me quick interactive questions first."*
- `/faber-rn-perf` — *"Run react native & expo 60fps performance audit with real verified baselines."*
- `/faber-iap-flow` — *"Walk me through server-verified in-app purchases & subscriptions architecture step by step."*
