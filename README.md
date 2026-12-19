# Zoo Detective Agency
Family detective adventure in French and English. P3.7: free exploration and existing Junior/Expert cases. See [continuation guide](doc/handoff.md) for the latest state.
## Quick Windows / phone test
Install Node.js 22.12+ (or a compatible newer LTS). In the repository:
```powershell
npm ci
npm run dev
```
On a phone connected to the same Wi-Fi as the PC, open the **Network** URL printed by Vite (typically http://192.168.x.x:5173). If Windows Firewall prompts, allow access on your private network only. Keep the terminal running. Select **Free exploration / Exploration libre** or start an investigation. Turn the phone to landscape. The Settings gear switches modes without losing either session.
## Production build
```powershell
npm test
npm run build
npm run preview
```
Preview the production build using the Network URL printed by Vite (usually port 4173). LAN HTTP is sufficient for browser testing, not for the offline-installable PWA on a phone: serve the production build via HTTPS to enable the service worker and offline installation. Deployment and real-device installation testing are separate upcoming milestones. The current production precache contains the full illustrated world, so the first offline download is substantial.
