# AX Component Showcase — Session Notes

---

## Session: April 19, 2026

### Goal
Migrate the AX Component Showcase (port 3205) from hand-rolled component copies to production-level library imports from:
- **`@walmart/ax-components`** (AllSpark) — AX-specific components
- **`@walmart/gtp-shared-components-3`** (LD 3.5) — Living Design primitives
- **`ld-kit`** — Web React LD component browser (reference only, not RN-compatible)

The end state: Patterns, Blueprints, and Sandbox scenarios are all backed by the same code engineers ship to production — enabling accurate field testing with real components and eventually real data.

---

## Library Inventory

| Library | Version Available | Location |
|---|---|---|
| `@walmart/ax-components` | 1.5.1 (installed) / **1.6.0** (source) | `~/Downloads/allspark-main/packages/components-library` |
| `@walmart/gtp-shared-components` (LD 2.x) | 2.2.8 | currently installed in project |
| `@walmart/gtp-shared-components-3` (LD 3.5 beta) | 3.0.0-beta.19 | `~/Desktop/Playground Starter Kit/node_modules/` |
| `ld-kit` | 0.1.0 | `~/Downloads/ld-kit-main` — web React only, reference use |
| `allspark-foundation` | monorepo | `~/Downloads/allspark-main/packages/allspark-foundation` |

> **Note:** `ld-kit` uses web React (Vite + browser DOM). Our project uses `react-native-web`.
> LD 3.5 components must come from `gtp-shared-components-3`, not `ld-kit` CX components.

---

## Component Mapping: Hand-Rolled → Production

### AX Components (`@walmart/ax-components`)

| Our `src/components/` | Production Component | Status |
|---|---|---|
| `AppHeader.tsx` | `Header` | ⚠️ Diverged — hand-rolled copy |
| `AssociateAvatar.tsx` | `AssociateAvatar` | ⚠️ Diverged — hand-rolled copy |
| `BottomNav.tsx` | `BottomNav` | ⚠️ Diverged — custom |
| `ClockingWidget.tsx` | `ClockAction` + `ClockedOut` | ⚠️ Diverged — we combine both into one widget |
| `ListItems.tsx` | `ActionListItem` + `AssociateListItem` | ⚠️ Diverged |
| `Metrics.tsx` | `Metric` | ⚠️ Diverged |
| `BottomFab.tsx` | `BottomAction` + `Insight` | ⚠️ Diverged |
| `NavHeader.tsx` | `Headers` | ⚠️ Diverged |
| `SectionHeader.tsx` | No direct match | 🔴 Custom only |
| `TeamSwitcher.tsx` | No direct match | 🔴 Custom only |

### LD 3.5 Components (`@walmart/gtp-shared-components-3`)

| Our `src/components/` | Production Component | Status |
|---|---|---|
| `Button.tsx` (LdButton) | `Button` | ⚠️ Diverged — hand-rolled |
| `Tag.tsx` | `Tag` | ⚠️ Diverged — hand-rolled |
| `Divider.tsx` | `Divider` | ⚠️ Diverged |
| `BottomSheet.tsx` | `BottomSheet` | ⚠️ Diverged |
| `SegmentedControl.tsx` | `TabNavigation` | ⚠️ Diverged |
| `ProgressBar.tsx` | `ProgressIndicator` | ⚠️ Diverged |
| `Card.tsx` | `Card` | ⚠️ Diverged |

---

## Migration Plan

### Phase 1 — Swap to production imports (no visible UI change)
Replace each hand-rolled component in `src/components/` with a direct import from the production libraries. Patterns, Blueprints, and Sandbox pages keep rendering identically but now use real production code.

**Order of operations (lowest risk → highest):**
1. `Divider` → `gtp-shared-components-3/Divider`
2. `Tag` → `gtp-shared-components-3/Tag`
3. `Button` (LdButton) → `gtp-shared-components-3/Button`
4. `ProgressBar` → `gtp-shared-components-3/ProgressIndicator`
5. `Card` → `gtp-shared-components-3/Card`
6. `BottomSheet` → `gtp-shared-components-3/BottomSheet`
7. `AssociateAvatar` → `ax-components/AssociateAvatar`
8. `BottomNav` → `ax-components/BottomNav`
9. `AppHeader` / `NavHeader` → `ax-components/Header` / `ax-components/Headers`
10. `ListItems` → `ax-components/ActionListItem` + `ax-components/AssociateListItem`
11. `Metrics` → `ax-components/Metric`
12. `BottomFab` → `ax-components/BottomAction` + `ax-components/Insight`
13. `ClockingWidget` → `ax-components/ClockAction` + `ax-components/ClockedOut`

### Phase 2 — Upgrade library versions
- Bump `ax-components` 1.5.1 → **1.6.0** (build from AllSpark source)
- Add `gtp-shared-components-3` (LD 3.5) as a direct project dependency
- Validate no breaking prop changes between versions

### Phase 3 — Production data integration
- Connect Sandbox scenarios to real API endpoints via `allspark-foundation` data layer
- Replace static mock data in scenarios (ForYouScreen, TodaysPlanScreen, YourTeamScreen) with live data hooks
- Enables real field testing in Sandbox with production-equivalent data

---

## Key Constraints
- `react-native-web` rendering must be preserved — no web-only DOM components
- `AGENTS.md` locked rules must remain: `AppHeader` and `ClockingWidget` in `MWHomeScenario.tsx` must not change during migration (swap underlying implementation, keep same props/API)
- Each Phase 1 swap must be visually verified in the browser at localhost:3205 before moving to the next component

---

## Status
- [x] Phase 1 — Production imports — ❌ **BLOCKED** (runtime environment incompatibilities)
- [ ] Phase 2 — Version upgrades
- [ ] Phase 3 — Production data

---

## Phase 1 Attempt — April 19, 2026

### What We Tried
Wrapped each hand-rolled component in `src/components/` with a thin wrapper that imports from the production library (`@walmart/gtp-shared-components` v2.2.8 for LD components, `@walmart/ax-components` v1.5.1 for AX components), maps props, and delegates rendering to the production component. Call sites (scenarios, screens) unchanged.

### Infrastructure Created
- **9 shim files** in `src/shims/` to paper over native/web incompatibilities
- **Vite config changes**: regex aliases, esbuild loader overrides, `process.env` defines, `optimizeDeps` tweaks

### Cascade of Failures

Each fix uncovered the next blocker. The full chain:

| # | Error | Root Cause | Fix Applied |
|---|---|---|---|
| 1 | `JSX syntax extension is not currently enabled` | `gtp-shared-components-3` (LD 3.5 beta) dist files contain JSX in plain `.js` files | Added `loader: { '.js': 'jsx' }` to esbuild |
| 2 | `Could not read from file: react-native-web/Libraries/...` | Global `.js→jsx` loader caused esbuild to process `react-native-safe-area-context`, which imports RN subpaths that don't exist in react-native-web | Regex alias for bare `react-native` only; subpath shims; `optimizeDeps.exclude` |
| 3 | `Could not resolve` various native modules | `ax-components` transitively requires `expo-image`, `@expo/vector-icons`, `@react-native-community/datetimepicker`, `@react-native-picker/picker`, `react-native-drop-shadow`, `react-native-device-info` | Created 7 no-op shim files |
| 4 | Server not responding (exit code 7) | Alias + loader + exclude approach still conflicting | Created `src/shims/gtp-shared-components-3.ts` proxy that re-exports from installed v2.2.8 (eliminated external path + removed JSX loader) |
| 5 | `JSX syntax extension` (again) | `react-native-markdown-display` also has JSX in `.js` source files | Created `src/shims/react-native-markdown-display.ts` |
| 6 | `Header`, `BottomNav`, `Metric` not found | These components are NOT exported from `@walmart/ax-components` barrel `index.js` | Changed to direct sub-path imports (`lib/components/Header`, etc.) |
| 7 | White page (no visible error) | `react-native-safe-area-context`'s `SafeAreaView` requires `SafeAreaProvider` ancestor — none exists in this web app | Created `src/shims/react-native-safe-area-context.ts` |
| 8 | `process is not defined` | `gtp-shared-components` utils reference `process.env.STYLEGUIDIST_ENV` — Node.js global doesn't exist in browsers | Added `define: { 'process.env': '{}' }` to Vite config |
| 9 | `Cannot read properties of undefined (reading 'gray')` | `process.env` define only applied to Vite transforms, NOT to esbuild pre-bundled chunks in `node_modules/.vite/deps/` — production Tag's `a11yRole()` still crashed, and token resolution in `variantStyles` failed | Added `optimizeDeps.esbuildOptions.define` — but zombie Vite process prevented clean restart/verification |

### Root Cause Analysis

**The production libraries (`@walmart/gtp-shared-components`, `@walmart/ax-components`) were built for React Native + Metro bundler.** Our project uses **React Native Web + Vite**. The gap between these two runtimes is fundamental:

1. **Metro handles JSX in `.js` files natively** — Vite/esbuild does not
2. **Metro resolves `react-native` subpaths** (e.g., `react-native/Libraries/Utilities/codegenNativeComponent`) — react-native-web doesn't have these paths
3. **Metro bundles native modules** (safe-area-context, expo-image, etc.) with native code — on web, these are meaningless and need shimming
4. **Metro injects `process.env`** as a global — browsers don't have it
5. **The production components assume a `SafeAreaProvider` in the React tree** — web apps don't need one, but the code crashes without it

Each shim is a band-aid that may silently break rendering, accessibility, or styling even if the crash is avoided. After 9 layers of shims and workarounds, the environment is fragile and untrustworthy.

### Recommendation

**❌ Do not continue this approach.** The cost/risk exceeds the value.

**Alternative approaches to discuss with the team:**

1. **Keep hand-rolled components** — They already pixel-match Figma and work perfectly in Vite. Treat them as the "design system preview" implementation.

2. **Selective swap (surgical)** — Test individual LD components (Tag, Divider, Button) in a sandboxed page first, only adopt ones with zero native dependencies and zero `process.env` references. Much smaller blast radius.

3. **Switch bundler to Metro/Expo** — If production library compatibility is a hard requirement, replace Vite with the bundler these packages were designed for. This is the only approach that eliminates the impedance mismatch entirely.

4. **Code-compare (reference-only)** — Use production components as *reference implementations* to align the hand-rolled code (same tokens, same a11y attributes, same logic), without runtime dependency. Best of both worlds: Vite stability + production accuracy.

### Files Modified (to be reverted)
- `vite.config.ts` — aliases, defines, optimizeDeps
- `src/main.tsx` — error boundary (diagnostic, should revert)
- `src/components/Tag.tsx` — wraps `gtp-shared-components` Tag
- `src/components/Controls.tsx` — wraps `gtp-shared-components` Button
- `src/components/ProgressBar.tsx` — wraps `gtp-shared-components` ProgressIndicator
- `src/components/Card.tsx` — wraps `gtp-shared-components` Card
- `src/components/BottomSheet.tsx` — wraps `gtp-shared-components` BottomSheet
- `src/components/Divider.tsx` — wraps `gtp-shared-components` Divider
- `src/components/AssociateAvatar.tsx` — wraps `ax-components` AssociateAvatar
- `src/components/BottomNav.tsx` — wraps `ax-components` BottomNav
- `src/components/AppHeader.tsx` — wraps `ax-components` Header
- `src/components/ListItems.tsx` — wraps `ax-components` ActionListItem
- `src/components/Metrics.tsx` — wraps `ax-components` Metric
- `src/screens/ComponentsShowcase.tsx` — TAG_COLORS changed to production set
- `src/shims/` — 9 new shim files (all can be deleted)

### How to Revert
```bash
# Option A: Discard all uncommitted changes
git checkout .

# Option B: Go back to main branch entirely
git checkout main
```

---

## Session 2: April 19, 2026 (continued)

### Context
After reverting the Phase 1 production library migration, we shifted focus to polishing the hand-rolled component library, building out the Sandbox experience, and upgrading the navigation and icon systems.

---

### Accomplished

#### 1. Patterns Page Overhaul
- Renamed page title from "AX Components" to **"Patterns"**
- Added `AxAppHeaderVariantsDemo` as a wide card showing all App Header variants
- Removed all **Figma node references** from 16 files (descriptions + comments)

#### 2. Components Page — Buttons & Tags
- Moved **[LD 3.5] Tags** from Patterns to Components page with all **11 valid TagColor values** (`warning`, `brand`, `positive`, `negative`, `info`, `edited`, `gray`, `cyan`, `orange`, `pink`, `yellow`)
- Added comprehensive **[LD 3.5] Button** section: full size × variant × disabled matrix
- Added disabled button border strokes (gray fill for primary/destructive, gray border for secondary/tertiary)
- Added **[LD 3.5] Link Button** — text-only underlined, regular weight (400), black color (#2E2F32), 3 sizes
- Renamed section "Status" → "Tags", "[AX] Tags" → "[LD 3.5] Tags"

#### 3. Icon System — Shared Library
- Fixed `ChevronLeftIcon` and `CloseIcon` rendering in App Header variants (root cause: `icons.tsx` SvgIcon only encoded color, not full SVG; fixed by inlining SVG paths in `AxAppHeader.tsx` using the local `SvgIconInline`)
- Added **9 MegaNav icons** to `icons.tsx`: `LdSearchIcon`, `LdBarcodeIcon`, `LdNoteIcon`, `LdBoxIcon`, `LdReceiptIcon`, `LdFacilityIcon`, `LdSignOutIcon`, `LdLinkExternalIcon`, `AxAssociateIcon`
- Added **6 App Header action icons** to `icons.tsx`: `PlusIcon`, `PrintIcon`, `SettingsIcon`, `BoltIcon`, `LocationPinIcon`, `HelpCircleIcon`
- All exported via `src/components/index.ts` barrel

#### 4. MegaNav — Complete Rewrite
- **Rewrote `src/screens/MegaNav.tsx`** from scratch using CSS transitions + raw HTML `<div>` elements for overlay/drawer (bypasses React Native Web stacking-context issues)
- Replaced emoji-based icons with proper AX/LD icon components from the shared library
- Drawer width: `calc(100% - 56px)` — leaves ~56px for overlay tap-to-close
- Works reliably in all device types within the Sandbox phone frame
- Replaced `Sign out` pill button with `<LdLinkButton size="small">Sign out</LdLinkButton>`
- Moved external link icon on "Share an idea or concern" inline (4px gap) instead of right-aligned

#### 5. Sandbox — For You Scenario
- Replaced the old `MegaNavScenario` import with the rewritten `MegaNav` from `../../screens/MegaNav`
- MegaNav renders as a simple child component — no portals, no refs, no `inline` prop needed
- All inventory navigation links preserved and functional

#### 6. Sandbox — Device Centering & Zoom
- Centered all devices (iPhone, Pixel, iPad Mini, Blueprint) on the canvas using `margin: auto`
- Added **zoom in/out controls** — floating pill in bottom-right with −, percentage (click to reset), +
- Range: 30% → 200%, smooth 150ms CSS transitions
- Fixed iPad Mini zoom clipping: combined device scale + zoom into a single `transform` with explicit sizer dimensions so scroll container knows true visual size

#### 7. All Inventory Screens — AX App Header "Back on Blue"
- Updated **AppHeader component** to auto-select default icon per variant:
  - `screen` → hamburger menu (24px)
  - `subScreen` → back chevron (28px, larger for better tap area)
  - `overlayScreen` → close X (24px)
- Replaced `NavHeader` with `AppHeader variant="subScreen"` in all **12 inventory scenarios**: ItemInformation, PriceChanges, ShelfAvailability, VizPick, Receiving, Topstock, AisleLocation, Pinpoint, RFIDScanning, Modulars, Features, ManagerApprovals
- Removed all **emoji icons** from App Header `headerRight` props across 7 scenarios — replaced with proper SVG icons from the library (SearchSvg, PlusIcon, PrintIcon, SettingsIcon, BoltIcon, LocationPinIcon, HelpCircleIcon)
- Removed all local `HelpIcon` component definitions (PriceChanges, RFIDScanning)

#### 8. Navigation Restructure
- Renamed sidebar section **"Materials" → "Design Systems"**
- Restructured **Workflows** into the **MODEL** section as two sibling items:
  - **Workflow Canvas** — routes to the existing `WorkflowsShowcase`
  - **Workflow Registry** — routes to a new ComingSoon page
- Sidebar now reads: **DESIGN SYSTEMS** → **MODEL** (Blueprint, Workflow Canvas, Workflow Registry) → **PROTO-BUILD** (Sandbox, Walkthrough)

---

### Files Modified (Session 2)

**Components:**
- `src/components/AppHeader.tsx` — added BackIcon (28px), CloseIcon, auto-icon selection per variant
- `src/components/icons.tsx` — added 15 new icons (MegaNav + App Header actions)
- `src/components/index.ts` — barrel exports for all new icons
- `src/components/Controls.tsx` — added `LdLinkButton`, enhanced `LdButton` (destructive + disabled)

**Screens:**
- `src/screens/MegaNav.tsx` — complete rewrite (CSS transitions, raw divs, proper icons)
- `src/screens/CurrentScreen.tsx` — title rename, variant demo, Figma node cleanup
- `src/screens/AxAppHeader.tsx` — fixed BackIcon/CloseIcon SVG rendering
- `src/screens/ComponentsShowcase.tsx` — Tags, Buttons, Link Button sections

**Sandbox:**
- `src/sandbox/SandboxPage.tsx` — centered devices, zoom controls, sizer wrapper
- `src/sandbox/scenarios/MWHomeScenario.tsx` — MegaNav integration (simplified)
- All 12 inventory scenarios — NavHeader → AppHeader + emoji → icon replacements

**App Shell:**
- `src/App.tsx` — renamed "Materials" → "Design Systems", restructured Workflows into MODEL section

---

### Architecture Decisions

1. **CSS transitions over React Native Animated for MegaNav** — RNW's `Animated` + `View` creates nested stacking contexts that bury overlays. Raw `<div>` with CSS `transform/transition` bypasses this entirely.

2. **No portals for inline MegaNav** — The MegaNav renders as a regular child with `position: absolute` + `zIndex: 499`. The container `<View>` has `position: relative`. Works in all device types.

3. **AppHeader auto-icon per variant** — Instead of requiring each scenario to pass a back chevron icon explicitly, the AppHeader defaults to the correct icon based on variant. Scenarios only need `headerLeft={{ onPress: onBack }}`.

4. **Combined zoom + device scale** — PhoneFrame's internal `transform: scale(device.scale)` is overridden (`scale: 1`), and the Sandbox applies a single `transform: scale(device.scale * zoom)` with `transformOrigin: top left` on a sizer wrapper that reports the true visual dimensions to the scroll container.

_Last updated: April 19, 2026_
