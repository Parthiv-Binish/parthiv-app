# Parthiv OS design system

Independent portfolio interface inspired by familiar desktop and mobile interaction patterns. No Apple logo, wallpapers, SF Symbols, app artwork, or bundled Apple fonts are used.

## Current implementation gaps (baseline audit)

1. The desktop menu bar is a small collection of shortcuts rather than a complete, keyboard-navigable application menu system.
2. Window chrome has close/minimise/maximise controls, but no native-style traffic-light hover glyphs, titlebar menu, tile actions, or dedicated full-screen Space behaviour.
3. The dock is static: it has no neighbour magnification, running indicators, minimized-window thumbnails, or auto-hide/position preferences.
4. Mission Control and Spotlight are basic overlays; Spotlight has no grouped results, keyboard selection model, Quick Look, or inline calculator.
5. Desktop wallpaper and icon layout are fixed CSS compositions; there is no wallpaper picker, draggable stack layout, or persisted grid arrangement.
6. The mobile shell is selected by a 760px width breakpoint, not pointer capability; it lacks an iPhone device frame for desktop preview and a persistent view switch.
7. Mobile chrome has a simple status row and home bar, but no Dynamic Island, realistic safe-area layout, Face ID sequence, or drag-tracked app dismissal.
8. Notification and Control Centre panels expose only a few simulated switches; there are no expandable modules, notification grouping/actions, or live system state beyond browser-accessible signals.
9. Workspace apps are functional but mostly share a single page template; Notes, Finder, Calendar, and Settings lack the requested native multi-pane/sidebar and toolbar patterns.
10. Accessibility and feedback are partial: touch targets vary, reduced motion is handled globally but reduced transparency/high contrast are not, and there is no shared haptic/sound/motion layer.

## Tokens

- Semantic text: label, secondary, tertiary, and quaternary label.
- Surfaces: system, secondary, tertiary, grouped, secondary grouped, and tertiary grouped backgrounds.
- Separators and fill levels 1–4.
- System palette: blue, green, indigo, orange, pink, purple, red, teal, yellow. Each has light and dark values.
- Accent choices: blue default, purple, pink, red, orange, yellow, green, teal, graphite. Selection is accent at reduced opacity; inactive controls and selections use neutral variants.
- Typography: native Apple system stack with Inter fallback; mono uses the platform monospace stack. No proprietary font files are bundled.
- Type scale: Large Title 34, Title 1 28, Title 2 22, Title 3 20, Headline 17, iOS Body 17, macOS Body 13, Callout 16, Subhead 15, Footnote 13, Caption 1 12, Caption 2 11.
- Spacing: 4px base grid. Window radius 12px, controls 7px, cards 22px, sheet top corners 38px.
- Materials: ultra-thin, thin, regular, thick. Blur is capped by component usage and falls back to opaque fills when unsupported or reduced.
- Elevation: active/inactive windows, popovers, dock, and tooltips.
- Motion: micro 120ms, standard 250ms, large 450ms; standard/snappy/bouncy easing presets. Reduced motion collapses durations.
- Targets: 24px pointer and 44px touch. Z layers are named and centralized.

## Engineering notes and honest limitations

- Hardware state is browser-limited. Wi-Fi, battery, sound output, brightness, sleep, restart, and shutdown are simulated unless a supported browser API provides read-only information.
- Camera and geolocation remain permission-gated. No visitor hardware data is fabricated.
- The platform font stack renders Apple's system font on Apple devices; other platforms use their installed system font or Inter if supplied by the deployment. No SF font files are shipped.
- CSS materials degrade to solid surfaces when blur is unsupported or reduced transparency is requested.
- Haptics, true OS-level window management, and hardware controls are unavailable to a normal web page; interactions should degrade gracefully.
- This phase adds the token layer without changing the existing app registry, store, or window manager. Later phases should migrate legacy styles to semantic tokens as surfaces are redesigned.

## Verification

The repository build is defined as `npm run build`. Visual QA targets are 1440×900 light/dark, 1024×768, and 390×844. Browser screenshot capture is not available through the GitHub file-editing connection; screenshots must be captured in a browser preview during QA.


## Manual QA checklist

- [ ] Boot screen appears without blocking semantic page content.
- [ ] Desktop pointer device defaults to MacBook view.
- [ ] Compact touch device defaults to iPhone view.
- [ ] iPad/large touch device retains desktop layout with touch-sized controls.
- [ ] View-as switch changes modes without closing open applications.
- [ ] iPhone preview fits the available desktop viewport and retains its frame.
- [ ] Menu bar opens and switches menus on hover and click.
- [ ] Menu items are keyboard reachable; Escape closes open menus.
- [ ] Command/Control shortcuts open Spotlight and manage windows.
- [ ] About dialog reports browser-exposed hardware data only.
- [ ] Control Centre clearly distinguishes simulated controls.
- [ ] Notification Centre opens from the clock/status area.
- [ ] Mission Control focuses the selected open window.
- [ ] Dock opens apps and marks running applications.
- [ ] Window close, minimize, maximize and resize controls respond.
- [ ] Mobile Dynamic Island expands on app launch.
- [ ] Mobile home indicator returns to Home from an open app.
- [ ] Mobile top-edge gestures open Notification/Control Centre.
- [ ] Camera permission is requested only after the visitor chooses Enable.
- [ ] Gallery imports and local notes/reminders remain browser-local.
- [ ] Light and dark themes preserve text and control contrast.
- [ ] Small, default and large text settings update mobile app content.
- [ ] Sound remains off until explicitly enabled.
- [ ] Reduced-motion preference suppresses nonessential movement.
- [ ] Reduced-transparency and high-contrast preferences remain legible.

## Delivery limitations

The browser preview is not a physical MacBook or iPhone. The device frame is a visual preview; OS hardware controls, real cellular signal, Face ID, hardware haptics and system power actions cannot be controlled by a web page. Lighthouse and multi-viewport screenshot comparisons require a browser QA session and are not claimed as completed by the repository build alone.
