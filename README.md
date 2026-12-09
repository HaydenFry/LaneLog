# LaneLog

<img src="assets/icon-192.png" width="80" alt="LaneLog icon">

**A swim race tracker for swimmers and coaches.**

[Open LaneLog](https://haydenfry.github.io/LaneLog/) · [Open the app directly](https://haydenfry.github.io/LaneLog/LANELOG.html)

LaneLog makes it easier to record swimming results, organize meets, track improvement, and manage a team roster. It runs in a browser without an account or server-side database.

## Features

- **Personal and Coach modes:** individual dashboards and searchable team rosters with optional profile photos and age groups.
- **Race logging:** event, pool course (SCY, SCM, LCM), time, date, meet, timing method, placement, practice/competition classification, notes, and optional individual 25/50/100-distance splits.
- **Race history:** filter by event, pool, swim type or meet; group results by named meet or session; edit, add notes or delete from the three-dot menu.
- **Performance:** personal bests, progression graphs, first-to-latest time and percentage change, and individual time goals. Competition bests and goals exclude practice and converted times by default.
- **Team leaderboard:** compare each swimmer's fastest actual competition time for a selected event and pool; optionally filter by age group.
- **Data portability:** browser autosave, CSV import/export (including historical results), JSON backups and legacy LL1 save-code restoration.
- **Appearance:** custom team colors, light/dark mode, and automatic device matching by default.
- **Demo mode:** fictional sample data that never overwrites your real log.
- **Installable web app:** home-screen support and offline access after the app's files have been cached successfully on a supported browser.

## Getting started

1. Open LaneLog in Safari, Chrome or another modern browser.
2. Select **Personal** to track your own times or **Coach** to create a roster and choose a swimmer.
3. Select **Log race**. Enter the event, pool and time; add optional details, splits and notes.
4. Open **Results** to review your history, best times and progress. Use **Goals** to set target times.
5. Open **Help → Explore demo data** to try the app without creating a personal record. Exit demo to return to your real log.
6. Use **Backups** to download a full JSON backup periodically.

For split entry, enter individual segment times rather than cumulative times (for example, `29.00, 31.12` for two 50-yard splits). For meet grouping, choose **Group by meet / session** in the race history sort menu. To use the leaderboard, open the Coach roster and select **Team leaderboard**.

## Screenshots

Fictional demonstration data, shown at a phone-sized viewport.

| Race history | Progress tracking |
| --- | --- |
| <img src="assets/dashboard.png" width="280" alt="LaneLog race history in demo mode"> | <img src="assets/progress.png" width="280" alt="LaneLog progression graph and improvement statistics"> |

## Install LaneLog

- **iPhone / iPad:** open the published site in Safari, tap Share, and choose Add to Home Screen.
- **Android / desktop:** use your browser's Install app or Add to Home Screen option when available.
- Open the app online first so its service worker can cache the files. After caching completes, test opening the app offline.

## Data and privacy

LaneLog stores swimming results, notes, photos, settings and roster data in browser local storage. No account, analytics, automatic cloud sync or server-side database is included. GitHub Pages may log ordinary web requests. Data does not automatically sync between devices. Clearing website data may erase the local log. Export JSON backups and keep them private, especially when they contain swimmer information. CSV exports contain the selected swimmer's race data; full JSON backups also include profiles, photos, goals and settings. Only store swimmer photos and personal information with appropriate permission. Demo data is fictional and is not saved over real data.

## Publishing on GitHub Pages

Place `index.html`, `LANELOG.html`, `manifest.webmanifest`, `sw.js` and the `assets/` directory at the publishing root of the repository. `index.html` redirects to `LANELOG.html` so both existing URLs continue to work. Commit the files and check the repository's Pages settings. Keep the same repository and publishing URL to retain browser-stored data. Make a backup before updating.

### Release check

- Open the published page on a computer and phone; check all navigation and menus.
- Add a test swim with splits and notes, refresh, and confirm it remains. Delete the test swim afterward.
- Export CSV and JSON; test restoring a backup using a separate browser profile to avoid overwriting real data.
- Enter and exit demo mode and confirm the real log is unchanged.
- Install the app if supported and verify offline access after the initial online load.

Built with HTML, CSS, JavaScript, the Web App Manifest and a service worker. No build step required.
