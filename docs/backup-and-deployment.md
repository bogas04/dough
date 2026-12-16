# Backups and deployment

Settings → Export backup produces an unencrypted JSON file. Keep it private. Import validates a supported backup and replaces all data in the current browser, including existing monthly items and confirmed occurrences. Export before replacing it. Different browsers and devices do not share IndexedDB; moving data requires a backup transfer. Clearing browser data can remove the only local copy.

`npm start` serves the project locally at port 8000 (or run `python3 -m http.server 8000`). For phone testing on the same network, use your computer's LAN address and port 8000. A plain HTTP LAN address may not support the service worker or installation because these require a secure context. For installable access use HTTPS or localhost.

The `pages.yml` workflow publishes only the static application on pushes to `main`. Choose **GitHub Actions** as the source in GitHub Settings → Pages. Public GitHub Pages code is visible to everyone; data remains in each visitor's browser. A public repository must not contain personal seed data, exported backups, or credentials. Review `git status --ignored` and staged contents before pushing. The workflow uses an allowlist of app files, including fictional `seed.json`, not the whole checkout. Your personal `seed-private.json` stays ignored.

Browser storage is scoped to origin: moving from localhost to GitHub Pages starts a separate empty database. Import a local backup deliberately if desired. The import itself is performed locally in the browser; backups are not automatically published.
