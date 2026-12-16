# Dough

A local-first personal wealth tracker. Formerly Stillwealth; existing backups remain compatible. No account, OAuth, backend, or Google configuration is required. Data is stored in this browser's IndexedDB. Use Settings & backup to export a plain JSON file and import it on another device. Import previews and then replaces the destination data; keep backups in a secure location. Clearing browser data or changing browsers can remove access to local data.

## Run locally

From this directory, run `npm start` (or `python3 -m http.server 8000`), then open `http://localhost:8000`. Any static host can serve these files. HTTPS (or localhost) is required for the installable offline experience. After the first successful visit, the service worker caches the application for offline use.

## MVP scope

Create, edit, delete and check in on assets in INR, THB, EUR or USD. Set manual exchange rates, track liquidity and estimated recovery, and estimate EPF/FD accrual from the last confirmed balance. Export and restore all app data as JSON. Dated investment and withdrawal cash flows can be recorded per asset, but XIRR is not displayed until return scope and history completeness can be established. Rates are manually maintained, and no market data is fetched. Google Sheets sync, snapshots, projections, encrypted backups and automatic cross-device sync are future work. Returns use current manual exchange rates and interest estimates are illustrative, not official statements.

## Monthly cash flow and runway

The asset register groups holdings and provides a quick balance update. Use “Edit details” to adjust the asset and choose whether it contributes to runway. Bank accounts and mutual funds with “liquid” or “arbitrage” in their name are included by default; review the selection for your circumstances. Runway is selected assets divided by monthly expenses, without assuming future income or investment growth. Monthly balance is income minus expenses and recurring investments, and appears once income is entered. Both use the manual exchange rates. Monthly items are included in JSON backups; older backups continue to import. Expenses are cash flows, not debt balances, and net worth currently reflects assets only.

Expense suggestions and optional example amounts are maintained in `data/expense-catalog.json`; suggested prices are not live quotes. The setup wizard only adds amounts entered or accepted by the user and skips existing matching expenses. Monthly items may include a start date; historical occurrence counts are schedule estimates, not actual transactions or changes to holdings. Recurring investments are included in the monthly balance, but do not automatically update assets or the XIRR ledger. URL hashes support direct navigation and browser back/forward. A welcome screen is shown once per browser session and honors reduced-motion settings.

Use “Review scheduled items” to select and record past monthly occurrences. The proposed amount is the current schedule amount, so review and edit each historical amount before saving. Confirmed records are stored in JSON backups and deduplicated by schedule and date; they do not update balances or enter XIRR calculations. Schedules without a start date cannot generate history. The catalog contains a sourced Microsoft 365 Personal reference price; prices for other plans remain blank when a reliable current price could not be verified.

## Privacy and publishing

The public `seed.json` contains fictional examples. Your `seed-private.json` and JSON backups are excluded by `.gitignore`. Never commit financial data, and review staged files before pushing. GitHub Pages serves public sites, including from private repositories when available. Each browser has separate local data; export a backup to move it between devices. The income target compares recorded expenses with entered income without modeling taxes and is not a retirement readiness calculation.

## GitHub Pages

The `Deploy to GitHub Pages` workflow publishes only the static app on pushes to `main`. In the repository's Settings → Pages, set the build and deployment source to **GitHub Actions**. A public Pages site serves the app code publicly; browser data is stored separately on each device. `seed.json` is fictional demo data; private seed and backup files are excluded from the repository and deployment.

## Documentation

- [Architecture and design decisions](docs/architecture.md)
- [Calculations and limits](docs/calculations.md)
- [Backups and deployment](docs/backup-and-deployment.md)

Run `npm run check` for syntax checks and automated tests (or `node --test tests/*.test.cjs`). GitHub Actions runs these checks before deployment and on pull requests.

For a safe first look, use **Try it out** on an empty overview to load the fictional `seed.json`. This saves examples in the browser and is only available while all tracked data is empty. Use **Clear demo** to remove the demo entries and their linked records while keeping other entries.
