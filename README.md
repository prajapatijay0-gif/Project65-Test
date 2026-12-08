# PROJECT 65 — free standalone PWA

No dependencies, API keys, subscriptions or payment details. Data stays in browser local storage; there is no account login or cross-device sync. Export backups frequently. Do not enter sensitive information on a shared browser.

## Try on Mac
Unzip and double-click index.html for a basic local preview. For full offline/PWA behavior, open Terminal in this folder and run `python3 -m http.server 8000`, then visit http://localhost:8000. Stop with Ctrl+C.

## Free hosting on GitHub Pages
1. Create a free account at https://github.com if needed.
2. Create a new public repository named project65. Do not upload personal backup files. The source contains the default fitness targets, not your actual logs.
3. Upload all files from this folder (not the enclosing folder or ZIP) using Add file > Upload files. Commit to main.
4. Open repository Settings > Pages. Under Build and deployment select Deploy from a branch, main, /(root), Save.
5. Wait for the Pages deployment. Open the URL displayed in Settings > Pages (usually https://YOUR-USERNAME.github.io/project65/).
6. On iPhone open that URL in Safari, Share > Add to Home Screen > Add. Open the installed app while online once, then try airplane mode. If offline does not work, reopen online and reload before retrying.

## Data
Home records additional foods and habits. Meals logs estimated planned macros separately; do not enter the same food again on Home. Changing planned portions does not change already logged meals; undo and re-log to update. Choose log date and matching weekday. Train stores sets by date and selected routine. Stats records weight and measurements and offers weekly reviews. Profile exports JSON backup and daily CSV; restore JSON replaces current records. Local data may differ between Safari and the installed app. Backup before switching devices or clearing storage.

Nutrition estimates vary by brand and preparation; the 65 kg target is aspirational, not a deadline. The default 1850 kcal is a substantial deficit against estimated maintenance; consider a smaller deficit. No actual progress is prefilled.

## Verification
JavaScript syntax checked. Physical iPhone, hosted HTTPS, and browser interaction tests are not verified in this package. No cloud authentication, push notifications, or automatic Apple Health sync. Free hosting is subject to provider terms.


## Premium edition update
Upload all individual files to the existing repository root. Keep the same URL and export a backup first. Storage key project65-v1 is unchanged. Includes premium styling, 21 original schematic meal illustrations, personal photo uploads, muscle-region diagrams, written guides, and short offline schematic MP4 movement-family clips for selected exercises. These are not photographs or verified exercise-specific videos. Other exercises have external video search links requiring internet. The clips are intentionally not presented as exact form instruction. No paid APIs. Browser and physical iPhone testing remain outstanding.
