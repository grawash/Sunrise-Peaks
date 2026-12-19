// Draws every icon and splash image for Android, iPhone and the stores:   node art/build.mjs
import{mkdirSync,readFileSync,readdirSync,rmSync,existsSync}from'node:fs';import{dirname,join}from'node:path';import{fileURLToPath}from'node:url';
import{sky,peaks,land,vehicle,svg,monoIcon}from'./draw.mjs';import{png}from'./render.mjs';
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),res=join(root,'android/app/src/main/res'),ios=join(root,'ios/App/App/Assets.xcassets'),store=join(root,'store');
const back=sky+peaks+land,all=back+vehicle(),SEEN='180 180 720 720',NAVY='#0c1022';   // SEEN: what a phone shows of the 1080 canvas
const put=(s,f,w,h)=>{mkdirSync(dirname(f),{recursive:true});png(s,f,w,h);console.log(f.slice(root.length+1).replaceAll('\\','/'),w+'×'+(h??w))};
const cut=(r,m=0)=>svg(`<clipPath id="r"><rect x="${180+m}" y="${180+m}" width="${720-2*m}" height="${720-2*m}" rx="${r}"/></clipPath><g clip-path="url(#r)">${all}</g>`,SEEN);

// Android: layered icon (background, car, one-colour), plus flat ones for old launchers
for(const[d,k]of Object.entries({mdpi:1,hdpi:1.5,xhdpi:2,xxhdpi:3,xxxhdpi:4})){const f=n=>join(res,'mipmap-'+d,n+'.png');
  put(svg(back),f('ic_launcher_background'),108*k);put(svg(vehicle()),f('ic_launcher_foreground'),108*k);put(svg(monoIcon),f('ic_launcher_monochrome'),108*k);
  put(cut(130,20),f('ic_launcher'),48*k);put(cut(340,20),f('ic_launcher_round'),48*k)}

// the game's own title lettering, straight from index.html
const mark=readFileSync(join(root,'../index.html'),'utf8').match(/<svg viewBox="0 0 912 106"[^>]*class="mark">([\s\S]*?)<\/svg>/)[1];
const title=(x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*106/912}" viewBox="0 0 912 106">${mark}</svg>`;
// Android's splash shows a round picture (the middle two thirds of the image) and the title underneath
const badge=(cx,cy,r)=>`<svg x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" viewBox="${SEEN}"><clipPath id="b"><circle cx="540" cy="540" r="358"/></clipPath><g clip-path="url(#b)">${all}</g></svg>`;
put(svg(badge(576,576,384),'0 0 1152 1152'),join(res,'drawable-xxxhdpi/splash_icon.png'),1152);
put(svg(title(40,114,720),'0 0 800 320'),join(res,'drawable-xxxhdpi/splash_title.png'),800,320);

// iPhone: one square icon without transparency, one splash picture that is cropped to the screen
put(svg(all,SEEN),join(ios,'AppIcon.appiconset/AppIcon-512@2x.png'),1024);
for(const n of['','-1','-2'])put(svg(`<rect width="2732" height="2732" fill="${NAVY}"/>${badge(1366,1290,330)}${title(916,1690,900)}`,'0 0 2732 2732'),join(ios,`Splash.imageset/splash-2732x2732${n}.png`),2732);

put(svg(all,SEEN),join(store,'icon-512.png'),512);put(svg(all,SEEN),join(store,'icon-1024.png'),1024);
