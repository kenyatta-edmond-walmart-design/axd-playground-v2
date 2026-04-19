# AX Component Showcase — Agent Guidelines

This file defines immutable rules and architectural conventions for this project.
AI agents and human contributors must follow all rules marked **🔒 LOCKED**.

---

## 🔒 Base Header Rule — NEVER CHANGE

**The Base scenario (`src/sandbox/scenarios/MWHomeScenario.tsx`) must always use the AX `AppHeader` component from `../../components` as its header.**

```tsx
// ✅ CORRECT — always use this in MWHomeScenario
import { AppHeader, AssociateAvatar, ChatIcon } from '../../components';

<AppHeader
  headerTitle="For You"
  variant="screen"
  bannerOnClose={() => {}}
  headerLeft={{ onPress: () => setNavOpen(true), accessibilityLabel: 'Navigation Menu' }}
  headerRight={{ icon: <ChatIcon color="#FFFFFF" size={24} />, onPress: () => {}, accessibilityLabel: 'Messages' }}
  AssociateAvatar={<AssociateAvatar associateName="Chris Kim" isClockedIn size="small" />}
/>
```

**Do NOT:**
- Replace `AppHeader` with a hand-rolled header component
- Inline the status bar, hamburger, or avatar directly in MWHomeScenario
- Wrap or shadow `AppHeader` with another component that modifies its props

**Why this rule exists:**
`AppHeader` is the pixel-accurate AX App Header (Figma node 180:235725) with iOS Dynamic Island status bar, correct spacing tokens, and the official hamburger icon that opens MegaNav. It is the single source of truth for the Base screen header. All future scenarios built on top of Base inherit this header — changing it would break design fidelity across every prototype.

**The hamburger (`headerLeft`) must always open MegaNav.** Do not remove or reassign `headerLeft.onPress`.

---

## 🔒 Base Clocking Widget Rule — NEVER CHANGE

**The Base scenario (`src/sandbox/scenarios/MWHomeScenario.tsx`) must always use the AX `ClockingWidget` component from `../../components` as its clocking widget.**

```tsx
// ✅ CORRECT — always use this in MWHomeScenario
import { ClockingWidget } from '../../components';

<ClockingWidget
  clockState="clocked-in"
  role="Food & Consumables TL"
  schedule="Today, 7:30am – 4:00pm"
  mealBreak="12:00pm – 12:30pm"
  storeNumber="Store #972"
  wmWeek="WM WK 9"
/>
```

**Do NOT:**
- Replace `ClockingWidget` with a hand-rolled widget component
- Inline the status dot, illustration, action buttons, or schedule info directly in MWHomeScenario
- Wrap or shadow `ClockingWidget` with another component that modifies its layout

**Why this rule exists:**
`ClockingWidget` is the pixel-accurate AX Clocking Widget (Figma node 18411:4560) with the correct TA/TL/Salaried illustration, status dot, schedule layout, and action buttons. It is the single source of truth for the Base screen clocking surface. All future scenarios built on top of Base inherit this widget — changing it would break design fidelity across every prototype.

---

## Tech Stack

- **Framework**: Vite + React Native Web (preview at localhost:3205)
- **Branch**: `experiment/new-navigation`
- **Scenario pattern**: Self-contained `.tsx` files in `src/sandbox/scenarios/`
- **Component library**: `src/components/` — import from `../../components` barrel

## Scenario Conventions

- **Base** (`MWHomeScenario`) is the starting point for all new screens
- New scenarios import from `../../components` and `../bridgeTokens`
- Register new scenarios in `SandboxPage.tsx`: add a `case` to `renderScenario()` and a slug mapping in `handleNavigate()`
- Use `NavHeader` (not `AppHeader`) for inventory detail screens that have a back arrow
- `Tag` uses `children` (not a `label` prop): `<Tag color="brand">Label text</Tag>`
- Valid `TagColor` values: `warning | brand | positive | negative | info | edited | gray | cyan | orange | pink | yellow`

## Component Import Rules

- Import `Divider` directly from `../../components/Divider` (not the barrel) to avoid conflict with `Primitives.Divider`
- `Button` and `ProgressBar` are imported directly: `../../components/Button`, `../../components/ProgressBar`
- All other components use the barrel: `../../components`
