import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({plugins:[react(),VitePWA({registerType:'autoUpdate',includeAssets:['icon.svg'],manifest:{name:'Zoo Detective Agency',short_name:'ZDA',start_url:'/',display:'standalone',background_color:'#142d32',theme_color:'#142d32',icons:[{src:'/icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]},workbox:{maximumFileSizeToCacheInBytes:5*1024*1024,globPatterns:['**/*.{js,css,html,svg,webp}']}})]});
