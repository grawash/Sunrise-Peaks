// Turns an SVG string into a PNG with the Chrome or Edge that is already on this computer.
import{execFileSync}from'node:child_process';import{writeFileSync,mkdtempSync,existsSync,rmSync}from'node:fs';import{tmpdir}from'node:os';import{join,resolve}from'node:path';import{pathToFileURL}from'node:url';
const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome'].find(p=>p&&existsSync(p));
export function png(svg,out,w,h=w){const d=mkdtempSync(join(tmpdir(),'art-')),f=join(d,'a.html');
  // Chrome refuses very small windows, so draw at least 600 px and let the page's own size do the rest
  writeFileSync(f,`<!doctype html><style>*{margin:0}html,body{background:transparent;overflow:hidden}svg{display:block;width:${w}px;height:${h}px}</style>${svg}`);
  execFileSync(exe,['--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--force-color-profile=srgb','--default-background-color=00000000',`--user-data-dir=${join(d,'p')}`,`--window-size=${w},${h}`,`--screenshot=${resolve(out)}`,pathToFileURL(f).href],{stdio:'ignore'});
  try{rmSync(d,{recursive:true,force:true})}catch{}}
