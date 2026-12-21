import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {VitePWA} from 'vite-plugin-pwa';
import {RELEASE} from './src/release';
// Relative paths support a dedicated host and a repository subdirectory (GitHub Pages).
export default defineConfig({base:'./',appType:'mpa',plugins:[react(),{name:'zda-release',apply:'build',generateBundle(){this.emitFile({type:'asset',fileName:'build-info.json',source:JSON.stringify({version:RELEASE})})}},VitePWA({
 registerType:'prompt',injectRegister:null,includeAssets:['icon.svg'],
 manifest:{id:'./',name:'Zoo Detective Agency',short_name:'ZDA',description:'A family detective adventure / Une aventure policière en famille',lang:'fr',start_url:'./',scope:'./',display:'fullscreen',display_override:['fullscreen','standalone'],orientation:'landscape',background_color:'#142d32',theme_color:'#142d32',
 icons:[{src:'icons/raccoon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'icons/raccoon-512.png',sizes:'512x512',type:'image/png',purpose:'any'},{src:'icons/raccoon-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]},
 workbox:{maximumFileSizeToCacheInBytes:5*1024*1024,globPatterns:['**/*.{js,css,html,svg,webp,png,ttf,webmanifest}'],skipWaiting:false,clientsClaim:true,cleanupOutdatedCaches:true,navigateFallback:'index.html',navigateFallbackAllowlist:[/\/(?:index\.html)?(?:\?.*)?$/],navigateFallbackDenylist:[/\/(?:assets|icons)\//]}
})]});
