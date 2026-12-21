# Zoo Detective Agency
Family detective adventure in French and English. P3.50: independent mobile PWA beta, free exploration and existing Junior/Expert cases. See [documentation index](doc/README.md), [continuation guide](doc/project/handoff.md) and [mobile beta](doc/frontend/mobile-beta.md).
## Quick Windows / phone test
Install Node.js 22.12+ (or compatible newer LTS). In the repository:
```powershell
npm ci
npm run dev
```
On a phone connected to the same Wi-Fi as the PC, open the **Network** URL printed by Vite (typically http://192.168.x.x:5173). If Windows Firewall prompts, allow access on your private network only. Keep the terminal running. Select **Free exploration / Exploration libre** or start an investigation. Turn the phone to landscape. The Settings gear switches modes without losing either session. This development server is not an offline install.
## Production beta
```powershell
npm test
npm run build
npm run beta:verify
npm run preview
```
The production files are in dist/. LAN HTTP is sufficient for browser testing but installation on a phone requires trusted HTTPS. See [mobile beta](doc/frontend/mobile-beta.md) for private HTTPS via Tailscale Serve or optional manual GitHub Pages publishing and Android/iPhone installation instructions. No public deployment runs automatically. The first offline download is around 245 MB; keep the game open until its offline-ready indicator appears.
