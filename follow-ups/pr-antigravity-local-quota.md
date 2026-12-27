# Published pull request

URL: https://github.com/akitaonrails/ai-usagebar/pull/597
Head: `djalmajr:fix/antigravity-live-quota` (`75c4524`)
Status: updated, open and mergeable; CI queued when checked.

## What this changes

A live Antigravity status line can report 0% weekly usage while Models & Quota already reports consumption. The account report used that status line directly, so refreshing kept the incorrect weekly value and omitted model pools. A local-RPC-only correction also loses the complete reading when that RPC becomes unavailable and the existing collector switches to `agy`.

The report now accepts complete local RPC quota for the same normalized account, or the official `agy /quota` reading when the CLI's saved `id_token_email` identifies that account. The credential fingerprint and account identity are checked before a CLI result can be cached, then the account is checked again before report projection. A sign-in change rejects the payload without caching it or serving it through fallback.

Session CLI readings use a separate credential-scoped cache so alternating a local account and a CLI account cannot overwrite each other's payloads and defeat the existing CLI refresh interval. Cloud Code's separate tracker is not substituted for a live session. Missing identity, another account, stale readings and ordinary local 401/403 responses retain their existing safeguards.

Public account IDs, account order, preferences and usage JSON shape remain stable. Matching uses an email hash; no raw address or credential is added to quota caches or reports. This reuses the existing credential reader, CLI invocation and parser, with no credential writes or new dependencies.

## Footprint

Seven files, +838 / -11. Most additions are regression fixtures and coverage for identity, cache publication, repeated refreshes and the real report consumer. The runtime change is scoped to Antigravity fetching/account attribution and report selection; no popover presentation changes are included.

## Checklist

- [x] Rust tests, all-target Clippy, rustfmt and frontend contracts pass on macOS.
- [x] Changelog entry is under Unreleased; released sections remain unchanged.
- [x] Regressions fail without their corresponding correction.
- [x] VALIDATION describes the live consumer check and identity/cache boundaries.
- [x] Existing collector, cache and parser reused; no unused helper.

## Testing

Executed on macOS. The combined build with the independent popover PR passed **2974 Rust tests, 0 failed, 24 opt-in tests ignored**. The focused Antigravity suite passed **241 tests**, with the live test run separately. All-target Clippy with warnings denied, rustfmt, dependency checks, changelog immutability and desktop/plugin/Mint/macOS packaging suites passed.

The real account report matched the complete `agy` reading, including Gemini weekly usage, session usage, Argon and the absolute weekly reset. At one validation point it reported 37% weekly and 26% session usage; the status line's weekly figure remained 0%.

Regression tests cover fresh local and verified CLI readings, missing/wrong identity with warm and cold caches, sign-in changes during the CLI run, restoration of the old login, local 401/403 behavior, and independent local/CLI accounts over two refresh rounds. A rejected account-switch payload must never enter the cache; restoring the original fixture login must run the CLI again and return 58%, not the rejected 37%. The two-account fixture returns 8%/37% while invoking the CLI only once across both rounds.

Eight executed mutations were detected by test assertions, including disconnecting the real report consumer, removing identity/cache checks and sharing the local/CLI cache. The original bytes were restored before final validation. No native Windows execution is claimed.
