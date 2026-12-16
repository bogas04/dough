# Architecture and decisions

Dough is a static, local-first application. It has no backend, account, OAuth handshake, telemetry, or automatic cross-device sync. Browser IndexedDB stores assets, monthly items, cash flows, schedules, settings, and confirmed occurrences as one app record. Each save commits the record and an optimistic revision together in one IndexedDB transaction; stale newer-version tabs are rejected rather than silently overwriting changes. The session-only welcome preference lives in session storage. The service worker caches the app and catalog for offline use after a successful first visit. A hash router provides navigation without server rewrite rules. The app uses local SVG artwork and system fonts, with no external font requests.

The original design proposed Google Sheets sync via OAuth. The MVP intentionally omits it; Google Sheets is future work, not a background integration. Market prices and currency rates are manually maintained. FX settings store units of each currency per INR; conversions use the current saved rates.

The data format retains Stillwealth identifiers and version 1 JSON backup compatibility after the Dough rename. IndexedDB and service worker names remain unchanged to preserve existing data and upgrade the existing cache. `seed.json` contains fictional examples, offered only when the app has no tracked data. Personal financial data is never included in the public repository. `.gitignore` excludes `seed-private.json` and JSON backups.

## Interface

The overview abbreviates large amounts and provides exact values on click or tap. The detailed asset and cash-flow views show full figures. Assets can be filtered by category or chart; expenses can be filtered by category or chart. Recoverable assets can have an optional list of named items whose values sum to the asset value. Existing values are preserved until the list is explicitly edited. The welcome is once per browser session and animations respect reduced-motion settings. The visual theme uses warm bakery colors and illustrations.

Expense wizard suggestions are maintained in `data/expense-catalog.json`, independently of UI code. Any reference price includes plan, date, and source, and is not assumed to match the user's actual bill. Users choose amounts and may skip every step. Existing matching names are not duplicated.

## Release checks

Node’s built-in test runner checks backup validation, currency and runway formatting, cash-flow math, schedule dates, stale-tab rejection, and publishing exclusions. GitHub Actions runs checks for pull requests and before publishing from main. Browser-based interaction and Safari persistence still require hands-on device testing; persistent storage is not guaranteed.
