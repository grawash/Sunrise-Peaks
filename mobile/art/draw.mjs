// The Sunrise Peaks icon, drawn by hand as flat polygons (SVG). Canvas 1080 = Android's 108dp adaptive icon: phones show
// the middle 720, cut to their own shape, and everything that matters sits inside a circle of radius 330 round (540,540).
const pt=p=>p.map(v=>v.join(',')).join(' ');
const poly=(p,fill,x='')=>`<polygon points="${pt(p)}" fill="${fill}" ${x}/>`;
// neighbouring polygons share an edge; a hairline stroke of the same colour hides the seam between them
const facet=(p,c)=>poly(p,c,`stroke="${c}" stroke-width="1.5" stroke-linejoin="round"`);

// a mountain: two sloping edges and a crooked ridge between them, filled with triangles. lit: the side facing the sun
function peak(edge,ridge,colors){let o='',k=0;for(let i=0;i<ridge.length-1;i++){
  if(edge[i+1]){o+=facet([ridge[i],edge[i],ridge[i+1]].map((p,j)=>p),colors[k++]);o+=facet([edge[i],edge[i+1],ridge[i+1]],colors[k++])}}return o}

export const defs=`<defs>
<linearGradient id="sky" x1="0" y1="120" x2="0" y2="660" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#34125f"/><stop offset=".26" stop-color="#8d1a6c"/><stop offset=".52" stop-color="#ee2f55"/><stop offset=".78" stop-color="#ff7d34"/><stop offset="1" stop-color="#ffc64d"/></linearGradient>
<radialGradient id="glow" cx="540" cy="395" r="330" gradientUnits="userSpaceOnUse"><stop offset=".46" stop-color="#ffc94f"/><stop offset=".6" stop-color="#ff8f3a" stop-opacity=".85"/><stop offset=".78" stop-color="#ff4f52" stop-opacity=".5"/><stop offset="1" stop-color="#e02a6a" stop-opacity="0"/></radialGradient>
<linearGradient id="sun" x1="0" y1="250" x2="0" y2="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffbe6"/><stop offset=".55" stop-color="#ffeea6"/><stop offset="1" stop-color="#ffc94a"/></linearGradient>
<linearGradient id="road" x1="0" y1="600" x2="0" y2="1080" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6a3570"/><stop offset=".4" stop-color="#43306f"/><stop offset="1" stop-color="#241a49"/></linearGradient>
<linearGradient id="soil" x1="0" y1="632" x2="0" y2="1080" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8c3276"/><stop offset=".4" stop-color="#52246c"/><stop offset="1" stop-color="#2b1449"/></linearGradient>
<linearGradient id="glass" x1="0" y1="-305" x2="0" y2="-200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#27204f"/><stop offset="1" stop-color="#0d0c26"/></linearGradient>
</defs>`;

export const sky=`<rect width="1080" height="1080" fill="url(#sky)"/><circle cx="540" cy="395" r="330" fill="url(#glow)"/><circle cx="540" cy="395" r="152" fill="url(#sun)"/>`;

const far=facet([[0,560],[90,520],[190,555],[300,500],[400,560],[470,535],[540,575],[620,530],[700,560],[800,505],[900,560],[1000,515],[1080,550],[1080,700],[0,700]],'#c92d63');
// left peak: the sun is to its right
const L=peak([[350,296],[290,380],[206,462],[84,560],[-60,690]],[[350,296],[356,390],[312,476],[348,570],[310,690]],['#9a7bc4','#8a68b8','#7a4fa0','#57307f','#63398c','#46256f','#4f2c78','#3b1f62'])
 +peak([[350,296],[392,366],[440,456],[494,552],[560,690]],[[350,296],[356,390],[312,476],[348,570],[310,690]],['#fff1d2','#ffdcae','#ff9d72','#f9705f','#e2486a','#cf3a6b','#b52d6c','#9c2668']);
// right peak: taller, the sun is to its left
const R=peak([[732,262],[680,350],[634,446],[584,548],[520,690]],[[732,262],[722,366],[766,466],[722,566],[770,690]],['#fff6dc','#ffe3b4','#ffa877','#fb7a62','#e64c68','#d33d6b','#b92f6d','#a02868'])
 +peak([[732,262],[802,350],[884,440],[1000,546],[1160,690]],[[732,262],[722,366],[766,466],[722,566],[770,690]],['#a486cc','#9270be','#7d52a4','#5b3383','#673c90','#492772','#522e7b','#3d2064']);
export const peaks=far+L+R;

const ground=poly([[-10,632],[1090,632],[1090,1090],[-10,1090]],'url(#soil)')+poly([[-10,632],[300,632],[-10,760]],'#6d2c78')+poly([[300,632],[470,632],[150,800],[-10,760]],'#8a3275')+poly([[-10,760],[150,800],[-10,1000]],'#4c2168')+poly([[1090,632],[800,632],[1090,770]],'#5c2670')+poly([[800,632],[610,632],[940,806],[1090,770]],'#7a2c70')+poly([[1090,770],[940,806],[1090,1010]],'#3f1b5c');
const road=poly([[478,632],[602,632],[1130,1090],[-50,1090]],'url(#road)')+poly([[478,632],[490,632],[46,1090],[-50,1090]],'#ffb63d')+poly([[590,632],[602,632],[1130,1090],[1034,1090]],'#ffb63d')
 +poly([[528,850],[552,850],[564,1090],[516,1090]],'#fff1d0');
export const land=ground+road;

// the car from the front. x runs from the middle to the side, y up is negative, 0 is the road; each shape is drawn for both
// halves, the right one a shade darker
const both=(p,a,b)=>facet(p.map(([x,y])=>[-x,y]),a)+facet(p,b??a);
const car=`<ellipse cx="0" cy="-5" rx="256" ry="17" fill="#0b0820" opacity=".55"/>`
 +both([[0,-18],[140,-18],[140,-60],[0,-60]],'#0d0a20')+both([[132,0],[200,0],[210,-12],[210,-100],[126,-100],[126,-8]],'#0b091c','#080616')                                   // tyres
 +both([[0,-310],[96,-310],[122,-296],[176,-196],[0,-196]],'#ff4b34','#d9223c')                                 // roof and pillars
 +both([[0,-318],[92,-318],[106,-308],[0,-304]],'#ff8a4e','#ff6a42')                                            // light on the roof edge
 +both([[0,-294],[92,-294],[104,-286],[146,-204],[0,-204]],'url(#glass)')                                       // windscreen
 +both([[164,-214],[178,-240],[220,-240],[226,-212],[182,-204]],'#e8303a','#b8183a')                            // mirrors
 +both([[0,-206],[158,-206],[112,-150],[0,-146]],'#ff6038','#f2403a')                                           // bonnet, middle
 +both([[158,-206],[182,-204],[226,-150],[112,-150]],'#ff3d36','#cf1f3c')                                       // bonnet, wing
 +both([[0,-148],[112,-151],[226,-151],[236,-96],[224,-52],[0,-52]],'#e62438','#b5173a')                        // nose
 +both([[0,-148],[112,-151],[226,-151],[230,-130],[0,-128]],'#ff4c36','#dc2a3c')                                // its upper edge
 +both([[0,-118],[92,-118],[78,-72],[0,-72]],'#120d28')                                                         // grille
 +both([[0,-52],[224,-52],[212,-30],[0,-30]],'#3a2c63','#2b2051')                                               // splitter
 +both([[108,-139],[216,-137],[222,-92],[132,-92]],'#1a1233')                                                   // lamp housings
 +both([[118,-132],[209,-130],[214,-99],[138,-99]],'#fff6d0')                                                   // lamps
 +poly([[-52,-204],[-18,-204],[-22,-148],[-72,-149]],'#fff3df')+poly([[18,-204],[52,-204],[72,-149],[22,-148]],'#ffe2c6') // stripes
 +poly([[-50,-317],[-18,-318],[-18,-296],[-48,-296]],'#fff3df')+poly([[18,-318],[50,-317],[48,-296],[18,-296]],'#ffe2c6')
 +poly([[-92,-294],[-30,-294],[-92,-204],[-146,-204],[-104,-286]],'#ff8d7a','opacity=".38"')+poly([[-8,-294],[16,-294],[-40,-204],[-66,-204]],'#ff8d7a','opacity=".38"');
export const vehicle=(x=540,y=792,k=.98)=>`<g transform="translate(${x} ${y}) scale(${k})">${car}</g>`;
export const svg=(body,vb='0 0 1080 1080',w=1080,h=w)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${defs}${body}</svg>`;

// one-colour version for Android's themed icons: only the opacity counts
const mask=`<mask id="cut"><rect x="-300" y="-340" width="600" height="360" fill="#fff"/>${[[[0,-288],[90,-288],[100,-282],[138,-210],[0,-210]],[[0,-118],[92,-118],[78,-72],[0,-72]],[[112,-136],[213,-134],[218,-95],[134,-95]]].map(p=>poly(p,'#000')+poly(p.map(([x,y])=>[-x,y]),'#000')).join('')}</mask>`;
const body=[[92,-318],[122,-296],[164,-214],[178,-240],[220,-240],[226,-212],[188,-198],[226,-150],[236,-96],[224,-52],[212,-30],[210,-12],[200,0],[132,0],[126,-26]];
export const mono=`<g fill="#fff">${mask}<circle cx="540" cy="395" r="152" opacity=".95"/>
 ${poly([[350,296],[500,566],[500,640],[100,640],[84,560],[206,462],[290,380]],'#fff','opacity=".45"')}${poly([[732,262],[574,566],[574,640],[990,640],[1000,546],[884,440],[802,350]],'#fff','opacity=".45"')}</g>`;
export const monoCar=`<g transform="translate(540 792) scale(.98)"><g mask="url(#cut)">${poly([...body,...body.map(([x,y])=>[-x,y]).reverse()],'#fff')}</g></g>`;
// the one-colour shapes may not overlap, or the car would vanish against the sun: leave a gap all round it
export const monoIcon=`<mask id="gap"><rect width="1080" height="1080" fill="#fff"/><g transform="translate(540 792) scale(.98)">${poly([...body,...body.map(([x,y])=>[-x,y]).reverse()],'#000','stroke="#000" stroke-width="34" stroke-linejoin="round"')}</g></mask><g mask="url(#gap)">${mono}</g>${monoCar}`;
