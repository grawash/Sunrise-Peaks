// Builds the phone version of the game into www/ for Capacitor.
// The game itself stays in ../index.html; this copies it and switches on app mode:
//  - window.SGP_APP: hides Multiplayer and the fullscreen buttons, ignores invite links
//  - window.SGP_SHARE_URL: link put on Daily Run share cards (set it once the store pages exist)
//  - saves (localStorage "sgp_*" keys) are mirrored to native storage, because iOS/Android may clear WebView storage
//  - the Android back button closes menus / pauses, and leaves the app from the main menu
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const SHARE_URL = process.env.SGP_SHARE_URL || '';

let html = readFileSync(join(here, '..', 'index.html'), 'utf8');

const shim = `<script>
window.SGP_APP=1;window.SGP_SHARE_URL=${JSON.stringify(SHARE_URL)};
(function(){var C=window.Capacitor,Pl=C&&C.Plugins||{},P=Pl.Preferences,A=Pl.App;
 if(P){var LS=window.localStorage,own=function(k){return String(k).indexOf('sgp_')===0},set=Storage.prototype.setItem,rem=Storage.prototype.removeItem,have=[];
  try{for(var i=0;i<LS.length;i++){var k=LS.key(i);if(k&&own(k))have.push(k)}}catch(e){}
  Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===LS&&own(k))P.set({key:String(k),value:String(v)}).catch(function(){})};
  Storage.prototype.removeItem=function(k){rem.call(this,k);if(this===LS&&own(k))P.remove({key:String(k)}).catch(function(){})};
  if(have.length)have.forEach(function(k){P.set({key:k,value:LS.getItem(k)}).catch(function(){})});
  else if(!sessionStorage.getItem('sgp_restored')){sessionStorage.setItem('sgp_restored','1');   // WebView storage was wiped: bring the saves back once
   P.keys().then(function(r){var ks=(r&&r.keys||[]).filter(own);if(!ks.length)return;
    return Promise.all(ks.map(function(k){return P.get({key:k}).then(function(x){if(x&&x.value!=null)set.call(LS,k,x.value)})})).then(function(){location.reload()})}).catch(function(){})}}
 if(A)A.addListener('backButton',function(){if(!(window.SGP_back&&window.SGP_back()))A.minimizeApp()});
})();
</script>`;

if (!html.includes('<head>')) throw new Error('index.html has no <head>');
html = html.replace('<head>', '<head>\n' + shim);

const out = join(here, 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), html);
console.log(`www/index.html written (${(html.length / 1048576).toFixed(2)} MB)` + (SHARE_URL ? `, share link ${SHARE_URL}` : ', no share link set'));
