# P3.14 — Mobile beta
## Goal
One independent installable PWA for Android and iPhone. Landscape preferred; home-screen icon, standalone launch, full-resolution illustrated world cached locally, independent investigation and exploration saves. No app-store account, backend or Android/iOS native project needed in this beta. Actual device audio/install and browser storage retention still require family testing.
## Build and verify
From the Windows repository root:
```powershell
npm ci
npm test
npm run build
npm run beta:verify
npm run preview
```
The build verifier checks standalone manifest, PNG icon dimensions and inclusion of every shipped HTML/JS/CSS/SVG/WebP/PNG/manifest resource in the precache (SW infrastructure is verified by the generated worker). Build output is dist/ (gitignored). The current initial offline download is about 245.6 MB, so use Wi-Fi and sufficient free storage. The game can be explored before the download finishes, but do not disconnect until “Monde disponible hors ligne” / “World available offline” appears in the start screen or Settings. Data/images are cached per browser origin/scope. Moving to a different host or clearing site data does not copy existing saves. An installed PWA can work without the server afterward, subject to OS/browser storage eviction. The cached build supports offline play; voices require local OS voices.
## Option A — Private HTTPS beta (recommended if keeping the family world private)
Install Tailscale on Windows and the test phone, sign in to the same trusted tailnet and enable HTTPS on the tailnet when prompted. With the production server still running on the PC (port 4173), open a second PowerShell:
```powershell
tailscale serve --bg 4173
```
Open the HTTPS URL printed by Serve on the phone while connected to the same trusted tailnet. Use **Serve**, not Funnel (Funnel is public). Keep the PC running until the game indicates offline readiness. For further releases, rebuild and restart the preview server, then reopen the same URL to discover an update. Stop serving with the corresponding Serve off command when no longer needed. See [Tailscale Serve documentation](https://tailscale.com/docs/reference/tailscale-cli/serve). A tailnet account/device setup is required. The user confirmed the private preview works on the Samsung S23. If Tailscale is installed but not in PATH, use `& "C:\Program Files\Tailscale\tailscale.exe" serve --bg 4173`. If Vite blocks the Tailscale HTTPS hostname, stop the preview server, set `$env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS = "your-pc.your-tailnet.ts.net"` (use your actual Serve hostname), then run `npm run preview` again. Do not disable hostname checks globally.
## Option B — Optional manual HTTPS publishing (GitHub Pages)
Only use this if the user agrees to publish the game and art to a publicly reachable URL, or has an eligible private Pages setup. A private source repository does not by itself guarantee private published content. Do not change repository visibility just to enable Pages. The included workflow runs only via manual dispatch, not on git push. In the repository Settings → Pages, set Source to GitHub Actions (if available for the repository/account). Then Actions → Publish mobile beta (manual) → Run workflow on the intended branch. Once the workflow completes, use the deployment URL from Actions or Settings → Pages. The relative-URL build supports the repository subdirectory and a root-level host. No deployment or repository setting is changed by applying the patch. To publish an update, run the workflow again after pushing the desired release.
## Install on phone
- Android: open the HTTPS URL in Chrome, wait for the offline-ready indicator, tap Install ZDA when offered or browser menu → Install app / Add to Home screen. Launch via the ZDA icon.
- iPhone: open the HTTPS URL in Safari, wait for the offline-ready indicator, tap Share → Add to Home Screen (enable Open as Web App if offered), then launch by tapping the icon. Rotate to landscape if not already there.
- Once installed, use Settings to inspect offline readiness. Test airplane mode: close/relaunch from the icon, enter free exploration, open a city/place, talk, check bag/notebook, reload and verify saved progress. Native local speech remains optional.
- Updates are explicit: when an updated service worker finishes downloading, tap Install update from the start screen or Settings; current saves remain. No automatic reload during play.
## Validation
Production build and browser service worker exercised on a local secure-context loopback subdirectory. The entire precache was present, then network disabled and the app reloaded; map, city and scene images were returned by the worker, character dialogue, backpack and saved location remained usable. An updated service worker was also verified to wait for explicit acceptance before reloading. The user confirmed successful private HTTPS preview and speech on a Samsung S23. Standalone installation and airplane-mode behavior on the actual phone have not been independently confirmed. P3.15 also passed 73 tests, production build, precache verification and mobile browser simulation; physical P3.15 audio/layout remain to be tested.
