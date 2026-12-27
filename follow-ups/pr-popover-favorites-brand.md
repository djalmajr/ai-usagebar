# Published pull request

URL: https://github.com/akitaonrails/ai-usagebar/pull/598
Head: `djalmajr:feat/tray-app-icon` (`6afb529`)
Status: updated, open and mergeable; CI queued when checked.

## What this changes

macOS users can select **App Icon** in Settings → Menu Bar Shows to display the same gauge as About, including when metrics are starred. Switching back to Chart, Logos or Quattro preserves the starred metrics. The host renders the SVG as an 18-point native template image so macOS supplies the menu bar color. The default remains Chart.

Favorited metrics in Customize use the theme accent, including on hover and keyboard focus. Provider headers now use the catalog name even with one named account, so an Antigravity session's masked email no longer becomes the header or its tooltip. Multiple accounts retain their labels and selection tabs; IDs and preferences stay unchanged. Account tabs reuse the native provider tabs' visible focus outline, including in Native Windows where the previous shadow-based ring disappeared.

The App Icon picker is localized in the four existing languages. Packaging includes its SVG license notices, and DESIGN records the presentation contract. Start at Login retains its existing platform-specific glyphs. This PR contains no Antigravity collection changes and is independent of #597.

## Screenshots

Production Vite bundles with fictitious provider data in isolated Chromium. Each comparison labels before and after. The original favorite/picker captures compare upstream v1.49.0 with the feature; header/focus captures compare the prior UI head with this follow-up. Windows is a browser preview, not native Windows execution.

Favorites: Classic, Native macOS and Native Windows, each light/dark:

![Favorite before and after in all six style/theme combinations](https://raw.githubusercontent.com/djalmajr/ai-usagebar/a34a88b7356be31dcbb870cdf166693bf607cd96/favorites-contact.png)

macOS picker: Classic and Native, each light/dark:

![App Icon picker before and after](https://raw.githubusercontent.com/djalmajr/ai-usagebar/a34a88b7356be31dcbb870cdf166693bf607cd96/picker-contact.png)

Single-account provider headers: all six style/theme combinations:

![Provider header before and after, without the account email](https://raw.githubusercontent.com/djalmajr/ai-usagebar/a34a88b7356be31dcbb870cdf166693bf607cd96/headers-contact.png)

Account labels, keyboard selection and focus: all six combinations:

![Account tabs and keyboard focus before and after](https://raw.githubusercontent.com/djalmajr/ai-usagebar/a34a88b7356be31dcbb870cdf166693bf607cd96/account-focus-comparison.png)

Actual AppKit render of the SVG at 18 points and 2x, on white for legibility (not a capture of the installed menu bar):

<img src="https://raw.githubusercontent.com/djalmajr/ai-usagebar/a34a88b7356be31dcbb870cdf166693bf607cd96/native-gauge-on-white.png" width="72" alt="AppKit rendering of the gauge SVG" />

The installed menu bar could not be captured automatically. Native SVG decoding/rendering and installed executable paths were checked on macOS.

## Footprint and compatibility

33 files, +491 / -39, including 227 lines of license notices. Runtime changes cover macOS tray selection/rendering, the shared picker/model, favorite styling, provider headers and account-tab focus. Configuration stores the new mode as `icon`; existing modes remain supported. No new dependencies.

## Checklist

- [x] Rust/frontend/packaging checks, Clippy and rustfmt pass.
- [x] Changelog changes are under Unreleased; released sections are unchanged.
- [x] Regression coverage checks icon mode with starred metrics, returning to Logos, and single/multiple account headers.
- [x] DESIGN, macOS docs and example configuration updated.
- [x] Existing SVG loader, theme tokens and focus treatment reused.

## Testing

Executed on macOS. Popover tests, TypeScript and the production bundle passed. The combined build with the independent Antigravity correction passed **2974 Rust tests, 0 failed, 24 opt-in tests ignored**, plus all-target Clippy, rustfmt, changelog/dependency checks and frontend contracts. macOS packaging: four tests passed. The focused menu-bar suite passed 30 tests.

Automated Chromium checks selected App Icon by mouse and keyboard, verified its host command, returned to Chart and compared starred preferences byte for byte. Header checks covered one and multiple accounts in all six style/theme combinations, confirmed no email in header/tooltips/accessibility names, selected the other account by keyboard, checked its changed metrics and preserved stars, and verified no overflow at 320/420 pixels. Account-tab focus measured a visible 2px accent outline in every combination.

Favorite color, hover, focus and About accent parity passed in all six combinations. AppKit decoded the exact SVG as a template and rendered it at 18 points; its path matches About. Five original feature mutations were detected, plus regressions that restored the single-account title and removed account-tab focus. The browser focus probe is not a CI gate. Nix source inclusion was checked statically; no Nix build or native Windows execution is claimed.
