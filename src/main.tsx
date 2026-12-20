import {createRoot} from 'react-dom/client';
import {App} from './ui/App';
import './style.css';
// The game owns map zoom. Block browser pinch on UI overlays as well as the canvas.
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('wheel',e=>{if(e.ctrlKey&&e.cancelable)e.preventDefault()},{passive:false});
createRoot(document.getElementById('root')!).render(<App/>);
