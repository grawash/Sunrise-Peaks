// Builds the phone version of the game into www/ for Capacitor.
// The game itself stays in ../index.html; this copies it and switches on app mode:
//  - window.SGP_APP: hides Multiplayer and the fullscreen buttons, ignores invite links
//  - window.SGP_SHARE_URL: link put on Daily Run share cards (set it once the store pages exist)
//  - saves (localStorage "sgp_*" keys) are mirrored to native storage, because iOS/Android may clear WebView storage
//  - the Android back button closes menus / pauses, and leaves the app from the main menu
//  - AdMob (ads.config.json): consent form where the law needs one, the iOS tracking prompt, and a full-screen
//    ad now and then when the player taps a button on a results screen (never during a drive); on the out-of-fuel
//    screen the player can also choose to watch a rewarded ad for a full tank (window.SGP_reward)
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const SHARE_URL = process.env.SGP_SHARE_URL || '';
const ADS = JSON.parse(readFileSync(join(here, 'ads.config.json'), 'utf8'));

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
(function(){var C=window.Capacitor,M=C&&C.Plugins&&C.Plugins.AdMob,ADS=${JSON.stringify(ADS)};if(!M)return;
 var cfg=ADS[C.getPlatform()],R=ADS.rules;if(!cfg||!cfg.interstitial)return;
 var t0=Date.now(),last=0,breaks=0,ready=false,can=false,npa=false,showing=false,pend=null,pass=false;
 function load(){if(!can)return;ready=false;M.prepareInterstitial({adId:cfg.interstitial,isTesting:ADS.testing,immersiveMode:true,npa:npa})
  .then(function(){ready=true}).catch(function(){setTimeout(load,60000)})}
 function done(){if(!showing)return;showing=false;last=Date.now();breaks=0;if(window.SGP_audio)window.SGP_audio(true);var f=pend;pend=null;if(f)f();load()}
 M.addListener('interstitialAdDismissed',done);M.addListener('interstitialAdFailedToShow',done);
 // a natural break: show an ad if one is loaded and the player has driven a while since the last one
 function adBreak(cont){breaks++;var now=Date.now();
  if(!ready||showing||now-t0<R.firstAfterSec*1000||(last&&now-last<R.minGapSec*1000)||breaks<R.minBreaks)return false;
  showing=true;ready=false;pend=cont;if(window.SGP_audio)window.SGP_audio(false);M.showInterstitial().catch(done);return true}
 var BTN={again:1,tomenu:1,sagain:1,sclose:1,dagain:1,dclose:1,zeMap:1};   // not the boss race retry: that stays instant
 document.addEventListener('click',function(e){if(pass||!e.isTrusted)return;var b=e.target&&e.target.closest&&e.target.closest('button');
  if(!b||!BTN[b.id]||(b.id==='again'||b.id==='tomenu')&&b.textContent.indexOf('LOBBY')>=0)return;
  if(adBreak(function(){pass=true;try{b.click()}finally{pass=false}})){e.stopImmediatePropagation();e.preventDefault()}},true);
 // rewarded ad on the out-of-fuel screen: cb(true) only once the reward was earned and the ad is closed
 var rw=false,rl=false,rcb=null,won=false,rt=0;
 function loadR(){if(!can||!cfg.rewarded||rw||rl)return;rl=true;M.prepareRewardVideoAd({adId:cfg.rewarded,isTesting:ADS.testing,immersiveMode:true,npa:npa})
  .then(function(){rl=false;rw=true;if(rcb&&!showing)showR()},function(){rl=false;if(rcb)endR(false);setTimeout(loadR,60000)})}
 function endR(ok){var f=rcb;rcb=null;clearTimeout(rt);if(showing){showing=false;if(window.SGP_audio)window.SGP_audio(true)}if(ok){last=Date.now();breaks=0}if(f)f(ok);if(!rw)setTimeout(loadR,500)}
 function showR(){clearTimeout(rt);showing=true;rw=false;won=false;if(window.SGP_audio)window.SGP_audio(false);M.showRewardVideoAd().catch(function(){endR(false)})}
 if(cfg.rewarded){M.addListener('onRewardedVideoAdReward',function(){won=true});
  M.addListener('onRewardedVideoAdDismissed',function(){setTimeout(function(){endR(won)},200)});M.addListener('onRewardedVideoAdFailedToShow',function(){endR(false)});
  window.SGP_reward=function(cb){if(rcb||showing)return cb(false);rcb=cb;if(rw)return showR();if(!can)return endR(false);rt=setTimeout(function(){if(!showing)endR(false)},12000);loadR()}}
 window.SGP_privacy=function(){M.showPrivacyOptionsForm().catch(function(){})};
 function start(){M.initialize({initializeForTesting:ADS.testing}).then(function(){return M.requestConsentInfo()})
  .then(function(ci){return ci.isConsentFormAvailable&&ci.status==='REQUIRED'?M.showConsentForm():ci})
  .then(function(ci){can=ci.canRequestAds!==false;if(ci.privacyOptionsRequirementStatus==='REQUIRED')document.body.classList.add('adpriv')},
        function(){can=true;npa=true})   // no consent message available: only non-personalised ads
  .then(function(){if(C.getPlatform()!=='ios')return;return M.trackingAuthorizationStatus().then(function(s){if(s&&s.status==='notDetermined')return M.requestTrackingAuthorization()})})
  .catch(function(){}).then(function(){load();loadR()})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,1500)});else setTimeout(start,1500);
})();
</script>`;

if (!html.includes('<head>')) throw new Error('index.html has no <head>');
html = html.replace('<head>', '<head>\n' + shim);

const out = join(here, 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), html);
console.log(`www/index.html written (${(html.length / 1048576).toFixed(2)} MB)` + (SHARE_URL ? `, share link ${SHARE_URL}` : ', no share link set'));
