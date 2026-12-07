# Zoo Detective Agency
P1.1 interaction prototype (not a complete investigation). Original art pending.
## Windows
Install Node.js 22 LTS or newer compatible with Vite 7 (22.12+). From repo root:
```powershell
npm ci
npm run dev
```
Open the URL printed by Vite. For phone testing on the same Wi-Fi, open the Network URL; allow Windows Firewall access on private networks if needed.
```powershell
npm test
npm run build
npm run preview
```
PWA service worker is generated in production build; installation/offline caching requires a secure origin (localhost or HTTPS), not plain HTTP from a phone on LAN. No server required for gameplay after production assets are cached. P1.1 uses an in-memory state (refresh resets demo).
See doc/project_status.md. Use the top ▣ button to compare overlay and split layouts. All art is placeholder; no case completion yet.
