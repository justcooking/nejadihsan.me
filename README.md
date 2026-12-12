# nejadihsan.me

Personal portfolio and interactive engineering showcase for **Nejad Ihsan** — building intention-driven, privacy-first software across **React 19 / TypeScript**, **Kotlin (Jetpack Compose)**, **Java Spring Boot**, and **PostgreSQL / Supabase**.

**Live Site:** [https://nejadihsan.me](https://nejadihsan.me)

---

## Design Engineering Architecture

### Dual-Theme Semantic Token System
- **Cinema-Dark Neutral (`#0A0A0B`)** and **Warm Parchment Editorial (`#F6F5F1`)** themes defined via CSS custom properties in `src/index.css` (`--bg-canvas`, `--bg-surface`, `--accent-safety`, `--accent-border`, `--accent-glow`).
- **Zero-FOUC Theme Boot:** A tiny synchronous inline script in `index.html` reads `localStorage.getItem('nejad-theme')` and applies `.theme-warm` to `<html>` before first paint, eliminating dark flashes on reload.
- Adaptive `public/favicon.svg` and `<meta name="theme-color">` tags track system color schemes automatically.

### Consent-First Digital Wellness (`Calm Mode`)
- Synchronizes with the OS `prefers-reduced-motion` media query while allowing manual override via the navbar badge, Hero telemetry pill, Command Palette, or `M` shortcut.
- When `calmMode` is active:
  - Tears down Lenis smooth-scroll interception and restores native browser scrolling.
  - Strips Motion FLIP `layoutId` shared-element projection across navigation pills and case-study modals.
  - Disables cursor spotlights, magnetic CTA displacement, and vertical `y` entrance translations—degrading modals and toasts to an instant `80ms` opacity fade.

### 60fps Zero-Re-Render Pointer Physics
- **Cached `DOMRect` Bounds:** Hero spotlights and Bento card borders measure layout geometry on `pointerenter` / `mouseenter` (invalidated passively on `resize`/`scroll`) instead of forcing layout reflows on every pointer pixel.
- **GPU-Only Compositing:** Pointer spotlights drive `useMotionValue` + `useMotionTemplate` directly with `0` React re-renders per move; Bento border illumination batches `--mouse-x` / `--mouse-y` CSS variable writes inside `requestAnimationFrame`.
- **Isolated Grain Layer:** Procedural SVG noise (`.bg-noise-overlay`) uses `contain: strict; transform: translateZ(0);` so mobile GPUs never repaint `<feTurbulence>` during scroll.

### Interactive Inline Sandboxes & Deep-Linked Case Studies
- **5 Live Client-Side Sandboxes:** Hands-on demos for **Select Tube** (Adult/Child mode & 2-hour cooling-off lock), **Qalbanion** (local keystroke autosave & opt-in theme extraction), **IdeaMine** (semantic idea graph), **MyRoots** (interactive LCA kinship solver), and **Capturabic** (RTL Arabic subtitle morphology + FSRS interval).
- **URL-Addressable Architecture Specs:** Modals sync bidirectionally with `?spec=<project-id>` via `history.pushState` and `popstate` (supporting browser Back/Forward and 1-click deep-link copying), with strict `Tab`/`Shift+Tab` keyboard focus trapping.
- **Global Keyboard Ergonomics:**
  - `⌘K` / `Ctrl K` — Command Palette (apps, notes, navigation, preferences)
  - `T` — Toggle Cinema-Dark / Warm Parchment theme
  - `M` — Toggle Calm Mode
  - `C` — Copy contact email to clipboard

---

## Local Development

```bash
npm install
npm run dev
```

### Verification & Production Build

```bash
npm run lint
npm run build
npm run preview
```
