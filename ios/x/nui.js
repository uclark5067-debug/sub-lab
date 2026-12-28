/*! Sub Lab new look (phone + PC). Copyright (c) 2026 uclark5067-debug. All rights reserved. */
(()=>{
'use strict';
const D=document,H=D.documentElement,LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const qs=new URLSearchParams(location.search),force=qs.get('ui');
const PHONE=force==='phone'||(force!=='pc'&&!!(window.SLIOS||window.Capacitor||(matchMedia('(pointer:coarse)').matches&&!matchMedia('(any-hover:hover) and (any-pointer:fine)').matches&&Math.min(screen.width,screen.height)<=1100)));
H.classList.add('nui',PHONE?'nui-phone':'nui-pc');
/* the old first-run tour points at the old layout, so it never runs here */
if(!LS.get('sublab-tour'))LS.set('sublab-tour','1');
if(PHONE){const m=D.querySelector('meta[name=viewport]');if(m)m.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';}

/* ---------- helpers ---------- */
const $=id=>D.getElementById(id);
const el=(h)=>{const t=D.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K=k=>{const a=[...D.querySelectorAll(`[data-k="${k}"]`)];return a.find(e=>e.type!=='number')||a[0]||null};
const val=k=>{const e=K(k);if(!e)return undefined;return e.type==='checkbox'?e.checked:e.value};
function setK(k,v){const e=typeof k==='string'?K(k):k;if(!e)return;if(e.type==='checkbox'){if(e.checked===!!v)return;e.checked=!!v}else{if(String(e.value)===String(v))return;e.value=v}
  e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}
const shown=e=>{if(!e)return false;if(e.closest('[hidden]'))return false;const r=e.closest('.row,label.check,.two,.three');return !r||getComputedStyle(r).display!=='none'};
const tr=t=>{try{return window.SLU&&SLU.lang&&SLU.lang.tr?SLU.lang.tr(String(t)):String(t)}catch(e){return String(t)}};
const short=t=>String(t).replace(/\s*\(.*?\)\s*/g,' ').replace(/\s+/g,' ').trim();
const NUM=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'];
const ico={
 menu:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
 play:'<svg viewBox="0 0 30 30" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M9 5v20l17-10z"/></svg>',
 pause:'<svg viewBox="0 0 28 28" width="22" height="22" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="6.5" height="20" rx="1.5"/><rect x="16.5" y="4" width="6.5" height="20" rx="1.5"/></svg>',
 build:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
 garage:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 10l9-6 9 6v10H3z M7 20v-7h10v7 M7 16h10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
 drive:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M3.8 11h5.6M14.6 11h5.6M12 14.2v6" stroke="currentColor" stroke-width="2"/></svg>',
 friends:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="9" cy="8.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="17" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5M15 14.5c2.6-.3 4.8 1 5.4 4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
 back:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 lock:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
 gear:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};

/* ---------- tile art ---------- */
const dish='repeating-conic-gradient(#d7dade 0 10deg,#22252c 10deg 36deg)';
const ART={
 rim:{stock:dish,'5spoke':'repeating-conic-gradient(#d7dade 0 22deg,#22252c 22deg 72deg)',mesh:'repeating-conic-gradient(#d7dade 0 5deg,#22252c 5deg 15deg)',deep:'radial-gradient(circle,#22252c 26%,#c6c8cc 28% 56%,#22252c 58%)',wire:'repeating-conic-gradient(#e3e5e8 0 3deg,#22252c 3deg 9deg)',swanga:'repeating-conic-gradient(#d7dade 0 14deg,#22252c 14deg 30deg)',turbine:'repeating-conic-gradient(from 10deg,#c6c8cc 0 18deg,#2a2e37 18deg 30deg)',blade:'repeating-conic-gradient(from 20deg,#d7dade 0 8deg,#22252c 8deg 45deg)',smooth:'radial-gradient(circle,#e9eaec 40%,#a7aab0 62%,#22252c 64%)',star:'repeating-conic-gradient(#d7dade 0 36deg,#22252c 36deg 72deg)',spin:'repeating-conic-gradient(#d7dade 0 40deg,#22252c 40deg 120deg)',dish:'radial-gradient(circle,#c6c8cc 22%,#22252c 24% 30%,#8e9298 32% 60%,#22252c 62%)',black:'repeating-conic-gradient(#3a3d44 0 10deg,#101114 10deg 36deg)'},
 finish:c=>({gloss:`linear-gradient(160deg,#fff4 0 18%,transparent 30%),${c}`,metallic:`radial-gradient(circle at 30% 30%,#fff6,transparent 55%),${c}`,candy:`linear-gradient(135deg,#0008,transparent 60%),radial-gradient(circle at 70% 30%,#fff5,transparent 40%),${c}`,matte:c,satin:`linear-gradient(170deg,#ffffff22,transparent 60%),${c}`,chrome:'linear-gradient(180deg,#f4f5f7,#7d828b 48%,#e9ebee 52%,#4a4e56)',pearl:`linear-gradient(135deg,#ffffff55,#ffd8f044,#c8ecff44),${c}`,flake:`radial-gradient(#fff8 1px,transparent 1.5px) 0 0/7px 7px,${c}`,cham:'linear-gradient(120deg,#2b1466,#0f8f7a,#e0a21a,#8a0f1e)'}),
 dz:(c,d)=>({'':c,twin:`linear-gradient(90deg,${c} 36%,${d} 36% 44%,${c} 44% 56%,${d} 56% 64%,${c} 64%)`,wide:`linear-gradient(90deg,${c} 35%,${d} 35% 65%,${c} 65%)`,side:`linear-gradient(0deg,${c} 40%,${d} 40% 52%,${c} 52%)`,pin:`repeating-linear-gradient(20deg,${c} 0 14px,${d} 14px 15.5px)`,flame:`radial-gradient(ellipse at 0 80%,${d} 0 30%,transparent 31%),radial-gradient(ellipse at 10% 30%,${d} 0 22%,transparent 23%),${c}`,fadex:`linear-gradient(90deg,${c},${d})`,fadey:`linear-gradient(0deg,${d},${c})`,camo:'radial-gradient(circle at 20% 30%,#4b5a2f 0 18%,transparent 19%),radial-gradient(circle at 70% 60%,#2e3620 0 20%,transparent 21%),radial-gradient(circle at 50% 10%,#7a6a44 0 14%,transparent 15%),#5d6b3a',tiger:`repeating-linear-gradient(115deg,${c} 0 16px,#111 16px 22px)`,check:'repeating-conic-gradient(#111 0 25%,#f2f2f2 0 50%) 0 0/24px 24px',splat:`radial-gradient(circle at 25% 30%,${d} 0 7%,transparent 8%),radial-gradient(circle at 70% 65%,${d} 0 9%,transparent 10%),radial-gradient(circle at 60% 20%,#fff 0 4%,transparent 5%),${c}`,space:'radial-gradient(#fff 1px,transparent 1.5px) 0 0/13px 13px,linear-gradient(135deg,#120a3a,#5a1d7a,#0b2a5a)',carbon:'repeating-linear-gradient(45deg,#26282d 0 4px,#16171a 4px 8px)'}),
 sub:{sdnew:'radial-gradient(circle,#c8141c 0 10%,#16171b 12% 24%,#5b6270 26% 44%,#16171b 46% 58%,#2a2e37 60%)',sundown:'radial-gradient(circle,#16171b 22%,#5b6270 24% 40%,#c8141c 42% 45%,#2a2e37 47%)',sd2500:'radial-gradient(circle,#16171b 26%,#6b7280 28% 44%,#c8141c 46% 49%,#2a2e37 51%)',skar:'radial-gradient(circle,#1b1b1f 20%,#3c4048 22% 42%,#ffc21a 44% 47%,#2a2e37 49%)',zv7:'radial-gradient(circle,#2a2e37 12%,#c8141c 14% 18%,#16171b 20% 46%,#2a2e37 48%)',kicker:'radial-gradient(circle,#ffc21a 0 9%,#16171b 11% 44%,#ffc21a 46% 48%,#2a2e37 50%)',dcaudio:'radial-gradient(circle,#38b6ff 0 8%,#16171b 10% 44%,#5b6270 46% 49%,#2a2e37 51%)',neo:'radial-gradient(circle,#ff2fb0 0 12%,#19ff4e 14% 22%,#38b6ff 24% 44%,#ffc21a 46% 49%,#2a2e37 51%)'},
 boxfin:{carpet:'repeating-linear-gradient(45deg,#1c1d21 0 2px,#141518 2px 4px)',gray:'repeating-linear-gradient(45deg,#5d6168 0 2px,#4d5157 2px 4px)',mdf:'linear-gradient(90deg,#b08a5a,#a07a4c)',red:'linear-gradient(160deg,#fff4 0 18%,transparent 30%),#b0141c',paint:'conic-gradient(#ff2fb0,#ffc21a,#19ff4e,#38b6ff,#ff2fb0)',splat:'radial-gradient(circle at 25% 30%,#ff2fb0 0 9%,transparent 10%),radial-gradient(circle at 70% 60%,#38b6ff 0 11%,transparent 12%),radial-gradient(circle at 55% 25%,#ffc21a 0 6%,transparent 7%),#16171b',ply:'repeating-linear-gradient(0deg,#d4b07a 0 6px,#c39d66 6px 9px)',liner:'radial-gradient(#ffffff14 1px,transparent 1.5px) 0 0/4px 4px,#202124',vinyl:'linear-gradient(160deg,#fff3 0 15%,transparent 28%),#0d0d0f',white:'linear-gradient(160deg,#fff 0 15%,#e3e4e6 40%)',carbon:'repeating-linear-gradient(45deg,#26282d 0 4px,#16171a 4px 8px)',blue:'repeating-linear-gradient(45deg,#1d3a8a 0 2px,#17307a 2px 4px)',chrome:'linear-gradient(180deg,#f4f5f7,#7d828b 48%,#e9ebee 52%,#4a4e56)'},
 scene:{lot:'linear-gradient(#5f7b99,#a9b8c6 55%,#3a3d42 56%)',meet:'radial-gradient(circle at 70% 35%,#ffcf6a 0 4%,transparent 18%),linear-gradient(#0b0f24,#1a1540 55%,#18181c 56%)',shop:'linear-gradient(#e6e8eb,#b4b8bf 60%,#5a5f68 61%)',garage:'linear-gradient(#cfc6b4,#a59a86 60%,#6a655b 61%)',pgarage:'linear-gradient(#5b5e63,#7d8086 58%,#45484d 59%)',wash:'linear-gradient(#5ab0e8,#9fd4f2 55%,#3c4a57 56%)',drivein:'radial-gradient(ellipse at 50% 30%,#f5f1e0 0 24%,transparent 25%),linear-gradient(#05060f,#141633 60%,#1b1b1f 61%)'},
 time:{auto:'linear-gradient(90deg,#9fc3e6 50%,#141633 50%)',day:'radial-gradient(circle at 70% 30%,#ffe27a 0 14%,transparent 15%),#8fc0ea',night:'radial-gradient(circle at 70% 30%,#f2f2e8 0 10%,transparent 11%),#0b0f24'}
};
const genArt=(k,v,i)=>{const hue=(i*47+(k.length*31))%360;return `linear-gradient(135deg,hsl(${hue} 45% 26%),hsl(${(hue+40)%360} 55% 14%))`};

/* ---------- car silhouette for car tiles ---------- */
const carSvg=(kind,c)=>{const p={van:'M6 40V18q0-6 6-6h44q8 0 12 10l6 8v10z',bus:'M4 40V12q0-4 4-4h58q4 0 4 4v28z',truck:'M4 40V26l6-2 8-10h20v12h28v14z',semi:'M4 40V12h22l6 12h36v16z',suv:'M4 40V22l10-10h34l12 10h8v18z',coupe:'M4 40V28l14-4 10-9h22l12 9 8 2v14z',sedan:'M4 40V27l14-3 10-10h24l12 10 10 2v14z'}[kind]||'';
  return `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 76 50'><path d='${p}' fill='${c}'/><circle cx='18' cy='40' r='6' fill='%23111'/><circle cx='58' cy='40' r='6' fill='%23111'/><circle cx='18' cy='40' r='2.6' fill='%23bbb'/><circle cx='58' cy='40' r='2.6' fill='%23bbb'/></svg>`).replace(/%2523/g,'%23').replace(/'/g,'%27')}') center 62%/78% no-repeat`};
const CARKIND={tenor:'sedan',kashira:'van',etk:'sedan',suburban:'van',tahoe:'suv',t5:'van',truck:'truck',hatch:'coupe',boxchevy:'sedan',boxcoupe:'coupe',caddy:'coupe',donk:'sedan',stepvan:'bus',bus:'bus',semi:'semi'};

/* ---------- palettes ---------- */
const PAL={paint:['#8a0f1e','#c8141c','#ff5a1f','#e0a21a','#f1efe9','#c9ccd2','#5c6470','#16171b','#0f8f7a','#1f4fd8','#2b1466','#5a2d82','#ff2fb0'],
 int:['#4a3a2e','#e8e2d6','#1b1b1f','#7a1420','#23407a','#5a2d82','#c9a06a'],
 rim:['#d7dade','#d9a520','#16171b','#8a0f1e','#1f4fd8','#5a2d82','#f1efe9'],
 neon:['#19ff4e','#38b6ff','#ff2fb0','#ffc21a','#f1efe9','#ff3b1f','#9b5cff'],
 box:['#16171b','#c8141c','#1f4fd8','#e0a21a','#f1efe9','#5a2d82','#0f8f7a']};

/* ---------- tabs ---------- */
const T=(k,o={})=>({t:'tiles',k,...o}),C=(k,pal,o={})=>({t:'dots',k,pal,...o}),G=(ks,o={})=>({t:'toggles',ks,...o}),R=(k,o={})=>({t:'range',k,...o}),X=(ks,o={})=>({t:'texts',ks,...o});
const TABS=[
 {id:'car',n:'Car',g:[T('car.model',{h:'Car',art:'car'}),C('car.int',PAL.int,{h:'Interior color'}),G(['car.open','car.clear','car.engine','car.rattle','car.rglass','#shirt'],{h:'Extras'}),{t:'shirtc'}]},
 {id:'paint',n:'Paint',g:[C('car.color',PAL.paint,{h:'Color'}),T('car.finish',{h:'Finish',art:'finish'}),T('car.dz',{h:'Design',art:'dz'}),C('car.dc',PAL.neon.concat(PAL.paint.slice(0,4)),{h:'Design color'}),G(['car.two'],{h:'Two-tone'}),C('car.color2',PAL.paint,{h:'Second color',if:'car.two'}),R('car.tint',{h:'Window tint'})]},
 {id:'wheels',n:'Wheels',g:[T('car.rim',{h:'Wheels',art:'rim'}),C('car.rimc',PAL.rim,{h:'Wheel color'}),T('car.ww',{h:'Tire stripe'}),T('car.ti',{h:'Tires'}),R('car.camb',{h:'Camber'}),R('car.poke',{h:'Wheel offset'})]},
 {id:'ride',n:'Ride',g:[T('car.sus',{h:'Suspension'}),G(['car.hydro'],{h:'Hop'}),R('car.drop',{h:'Lowered'}),R('car.lift',{h:'Raise it'}),T('car.hsc',{h:'Hood'}),T('car.spo',{h:'Spoiler'}),T('car.rf',{h:'Roof'}),T('car.horn',{h:'Horn'}),R('car.shake',{h:'Car shake'})]},
 {id:'subs',n:'Subs',g:[T('sub.style',{h:'Sub',art:'sub'}),T('box.n',{h:'How many',num:1,btn:'maxBtn',btnN:'Max out'}),T('sub.size',{h:'Size'}),T('sub.stacks',{h:'Motor'}),T('sub.flex',{h:'Flex'}),T('sub.mount',{h:'Mounting'}),T('sub.led',{h:'LED ring'})]},
 {id:'box',n:'Box',g:[T('box.type',{h:'Box',art:'box'}),T('box.finish',{h:'Finish',art:'boxfin'}),C('box.fcol',PAL.box,{h:'Box color'}),T('box.shape',{h:'Shape'}),T('box.face',{h:'Subs face'}),G(['box.wall','box.trim','box.plexi','box.poles'],{h:'Extras'}),X(['box.logo'],{h:'Words on the box'})]},
 {id:'power',n:'Power',g:[T('amp.model',{h:'Amp'}),T('amp.count',{h:'How many amps'}),R('tone.amp',{h:'Watts per sub'}),T('amp.look',{h:'Amp look'}),T('elec.batt',{h:'Extra batteries'}),T('elec.alts',{h:'Alternators'}),G(['elec.big3','elec.hidle','elec.hood'],{h:'Engine bay'})]},
 {id:'lights',n:'Lights',g:[G(['car.lights','car.under','box.leds','car.amb'],{h:'Lights'}),C('car.underc',PAL.neon,{h:'Underglow'}),C('box.ledc',PAL.neon,{h:'Box LEDs'}),C('car.hlc',['#f4f1e6','#cfe6ff','#ffe27a','#38b6ff','#ff2fb0','#9b5cff'],{h:'Headlights'}),T('sub.led',{h:'Sub LED ring'})]},
 {id:'sound',n:'Sound',g:[{t:'songs'},{t:'hz'},T('tone.mode',{h:'Play'}),T('tone.wave',{h:'Wave'}),{t:'song'},G(['tone.slow'],{h:'Cone'}),R('snd.boost',{h:'Bass boost'})]},
 {id:'place',n:'Place',g:[T('car.scene',{h:'Where',art:'scene'}),T('car.time',{h:'Time',art:'time'}),G(['car.rain'],{h:'Weather'})]},
 {id:'themes',n:'Themes',g:[{t:'themes'}]}
];

/* ---------- themes (one for every car, plus dad's) ---------- */
const THEMES=[
 {id:'dad',n:'Pimp Daddy',car:'caddy',lock:1,art:'repeating-linear-gradient(20deg,#3a0d5c 0 16px,#d9a520 16px 17.5px),#3a0d5c',
  set:{'car.color':'#3a0d5c','car.finish':'candy','car.dz':'pin','car.dc':'#d9a520','car.rim':'wire','car.rimc':'#d9a520','car.ww':'wg','car.int':'#5a2d82','car.sdt':'PIMP DADDY','car.ban':'PIMP DADDY','car.bkt':'PIMP DADDY','car.plate':'PIMPDADY','car.plst':'vintage','car.txc':'#d9a520','car.hsc':'blower','car.sus':'hyd','car.hydro':true,'car.drop':3,'car.under':true,'car.underc':'#d9a520','box.leds':true,'box.ledc':'#ffc21a','sub.led':'purple','car.amb':true,'box.finish':'paint','box.fcol':'#3a0d5c','box.trim':true,'car.horn':'musical','car.tint':0.55}},
 {id:'voltage',n:'Voltage',car:'tenor',art:'linear-gradient(112deg,#0c0e14 46%,#38b6ff 47% 50%,#0c0e14 51%)',set:{'car.color':'#0c0e14','car.finish':'satin','car.dz':'twin','car.dc':'#38b6ff','car.rim':'blade','car.rimc':'#16171b','car.under':true,'car.underc':'#38b6ff','box.leds':true,'box.ledc':'#38b6ff','sub.led':'blue','car.tint':0.75,'car.sdt':'VOLTAGE'}},
 {id:'cargo',n:'Night Cargo',car:'kashira',art:'linear-gradient(0deg,#0a2a22 40%,#19ff4e 40% 44%,#0a2a22 44%)',set:{'car.color':'#0a2a22','car.finish':'metallic','car.dz':'side','car.dc':'#19ff4e','car.rim':'deep','car.rimc':'#16171b','car.under':true,'car.underc':'#19ff4e','box.leds':true,'box.ledc':'#19ff4e','sub.led':'green'}},
 {id:'wagon',n:'Autobahn',car:'etk',art:'linear-gradient(90deg,#c9ccd2 35%,#1f4fd8 35% 65%,#c9ccd2 65%)',set:{'car.color':'#c9ccd2','car.finish':'pearl','car.dz':'wide','car.dc':'#1f4fd8','car.rim':'mesh','car.rimc':'#c9ccd2','car.tint':0.6,'sub.led':'white'}},
 {id:'g20',n:'Shag Wagon',car:'suburban',art:'linear-gradient(0deg,#e0a21a,#ff5a1f 50%,#8a0f1e)',set:{'car.color':'#ff5a1f','car.finish':'gloss','car.dz':'fadey','car.dc':'#e0a21a','car.rim':'smooth','car.rimc':'#f1efe9','car.ww':'white','car.int':'#c9a06a','box.finish':'carpet'}},
 {id:'tahoe',n:'Blackout',car:'tahoe',art:'linear-gradient(160deg,#fff2 0 15%,transparent 28%),#0d0d0f',set:{'car.color':'#0d0d0f','car.finish':'gloss','car.dz':'','car.rim':'black','car.rimc':'#16171b','car.tint':0.9,'car.under':true,'car.underc':'#ff3b1f','box.leds':true,'box.ledc':'#ff3b1f','sub.led':'red'}},
 {id:'t5',n:'Surf Bus',car:'t5',art:'linear-gradient(0deg,#f1efe9 50%,#0f8f7a 50%)',set:{'car.color':'#0f8f7a','car.finish':'gloss','car.two':true,'car.color2':'#f1efe9','car.rim':'smooth','car.rimc':'#f1efe9','car.ww':'white'}},
 {id:'truck',n:'Blow Through',car:'truck',art:'radial-gradient(ellipse at 0 80%,#ffc21a 0 30%,transparent 31%),radial-gradient(ellipse at 10% 30%,#ff5a1f 0 22%,transparent 23%),#16171b',set:{'car.color':'#16171b','car.finish':'gloss','car.dz':'flame','car.dc':'#ff5a1f','car.rim':'dish','car.ti':'mud','car.sus':'lift','car.rf':'bar'}},
 {id:'hatch',n:'Magma',car:'hatch',art:'radial-gradient(circle at 30% 60%,#ff6a1a 0 6%,transparent 22%),radial-gradient(circle at 74% 34%,#ff6a1a 0 5%,transparent 20%),#17110f',set:{'car.color':'#17110f','car.finish':'flake','car.dz':'splat','car.dc':'#ff6a1a','car.rim':'turbine','car.rimc':'#ff6a1a','car.spo':'wing','car.under':true,'car.underc':'#ff5a1f'}},
 {id:'box',n:'Velvet',car:'boxchevy',art:'repeating-radial-gradient(circle at 50% 120%,#6d1230 0 9px,#8f2a48 9px 11px)',set:{'car.color':'#6d1230','car.finish':'candy','car.dz':'pin','car.dc':'#f1efe9','car.rim':'swanga','car.rimc':'#d7dade','car.ww':'thin','car.int':'#e8e2d6','car.ti':'thin'}},
 {id:'boxcoupe',n:'Deep Freeze',car:'boxcoupe',art:'linear-gradient(0deg,#e9f7ff,#6fb7dc 62%,#2f6f98)',set:{'car.color':'#6fb7dc','car.finish':'pearl','car.dz':'fadey','car.dc':'#e9f7ff','car.rim':'swanga','car.rimc':'#e9f7ff','car.under':true,'car.underc':'#38b6ff'}},
 {id:'caddy',n:'Gold Rush',car:'caddy',art:'linear-gradient(160deg,#fff4 0 18%,transparent 30%),#d9a520',set:{'car.color':'#d9a520','car.finish':'flake','car.dz':'','car.rim':'wire','car.rimc':'#d9a520','car.ww':'gold','car.int':'#e8e2d6'}},
 {id:'donk',n:'Candy Paint',car:'donk',art:'linear-gradient(135deg,#0008,transparent 60%),radial-gradient(circle at 70% 30%,#fff5,transparent 40%),#c8141c',set:{'car.color':'#c8141c','car.finish':'candy','car.dz':'','car.rim':'smooth','car.rimc':'#f1efe9','car.ti':'thin','car.int':'#f1efe9','car.tint':0.4}},
 {id:'stepvan',n:'Ice Cream',car:'stepvan',art:'linear-gradient(0deg,#ff9fcf 0 30%,#f1efe9 30%)',set:{'car.color':'#f1efe9','car.two':true,'car.color2':'#ff9fcf','car.finish':'gloss','car.rim':'smooth','car.rimc':'#ff9fcf','sub.led':'purple'}},
 {id:'bus',n:'Last Bell',car:'bus',art:'repeating-linear-gradient(8deg,transparent 0 20px,rgba(238,244,239,.75) 20px 22px),#1d3b2e',set:{'car.color':'#1d3b2e','car.finish':'matte','car.dz':'pin','car.dc':'#eef4ef','car.rim':'dish','car.rimc':'#16171b','box.leds':true,'box.ledc':'#19ff4e'}},
 {id:'semi',n:'Big Rig Chrome',car:'semi',art:'linear-gradient(180deg,#f4f5f7,#7d828b 48%,#e9ebee 52%,#4a4e56)',set:{'car.color':'#c9ccd2','car.finish':'chrome','car.dz':'','car.rim':'smooth','car.rimc':'#d7dade','car.rf':'bar'}},
 {id:'galaxy',n:'Galaxy',art:'radial-gradient(#fff 1px,transparent 1.5px) 0 0/13px 13px,linear-gradient(135deg,#120a3a,#5a1d7a,#0b2a5a)',set:{'car.dz':'space','car.finish':'pearl','car.color':'#120a3a','car.under':true,'car.underc':'#9b5cff','sub.led':'purple'}}
];
/* the passcode is the same one that opens the locked character (smooth.js), so one code opens both */
const MK='1dvzw241ckvcvy';
const mkHash=e=>{let t=3735928559,o=1103547991;e='sub-lab|'+String(e).toLowerCase().replace(/[^a-z0-9]/g,'');for(let n=0;n<400;n++)for(let r=0;r<e.length;r++){const s=e.charCodeAt(r)+n;t=Math.imul(t^s,2654435761);o=Math.imul(o^s,1597334677)}t=Math.imul(t^t>>>16,2246822507)^Math.imul(o^o>>>13,3266489909);o=Math.imul(o^o>>>16,2246822507)^Math.imul(t^t>>>13,3266489909);return (o>>>0).toString(36)+(t>>>0).toString(36)};
const opened=()=>LS.get('sublab-mk')===MK;

/* ---------- build the new screens ---------- */
const top=el(`<div id="nuiTop">
 <div class="nt-name"><h1 id="nuiCar">Sub Lab</h1><p id="nuiSub"></p></div>
 <nav class="nt-btns">
  <button type="button" data-go="tSub" class="pc">Sub</button><button type="button" data-go="tCar" class="pc">Build</button><button type="button" data-go="tRoom" class="pc">Bedroom</button><button type="button" data-go="tPlace" class="pc">Places</button>
  <button type="button" data-act="garage" class="pc">Garage</button><button type="button" data-act="friends" class="pc">Friends</button>
  <button type="button" data-act="look" class="pc">Look</button>
  <button type="button" data-act="menu" aria-label="Menu" class="nt-menu">${ico.menu}<span class="pc">Menu</span></button>
  <button type="button" data-go="tDrive" class="nt-drive pc">Drive</button>
 </nav></div>`);
const knob=el(`<div id="nuiKnob">
 <svg viewBox="0 0 200 200" aria-hidden="true"><g id="nkTicks"></g><circle cx="100" cy="100" r="77" fill="#262a33"/><circle cx="100" cy="100" r="77" fill="none" stroke="#424956" stroke-width="1.5"/><circle cx="100" cy="100" r="58" fill="#0f1115"/><line id="nkNeedle" x1="100" y1="27" x2="100" y2="38" stroke="#ff4a26" stroke-width="5" stroke-linecap="round"/></svg>
 <div class="nk-hit" role="slider" tabindex="0" aria-label="Bass knob" aria-valuemin="0" aria-valuemax="100"></div>
 <div class="nk-db"><b id="nkDb">0.0</b><span>dB</span></div>
 <button type="button" id="nkPlay" aria-label="Play">${ico.play}</button></div>`);
const dock=el(`<div id="nuiDock">
 <div class="nd-grab" aria-hidden="true"></div>
 <div class="nd-head"><div class="nd-tabs" role="tablist"></div><button type="button" class="nd-all">${ico.gear}<span>All settings</span></button></div>
 <div class="nd-bw"><button type="button" class="nd-arr l" aria-label="Scroll left" tabindex="-1">‹</button><div class="nd-body"></div><button type="button" class="nd-arr r" aria-label="Scroll right" tabindex="-1">›</button></div>
 <button type="button" class="nd-done">Done</button></div>`);
const home=el(`<div id="nuiHome">
 <div class="nh-db"><b id="nhDb">0.0</b><span id="nhLine">Turn it up</span></div>
 <div class="nh-row"><div class="nh-col"><button type="button" data-act="build">${ico.build}Build</button><button type="button" data-act="garage">${ico.garage}Garage</button></div>
 <div class="nh-knob"></div>
 <div class="nh-col"><button type="button" data-go="tDrive" class="nh-drive">${ico.drive}Drive</button><button type="button" data-act="friends">${ico.friends}Friends</button></div></div></div>`);
const back=el(`<button type="button" id="nuiBack" aria-label="Back">${ico.back}<span>Build</span></button>`);
const lockDlg=el(`<dialog id="nuiLock"><form method="dialog"><h2>Locked</h2><p id="nlWhat">Type the passcode to open it.</p><input type="text" id="nlCode" placeholder="Passcode" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Passcode"><div class="nl-b"><button type="button" id="nlNo">Cancel</button><button type="submit" id="nlGo" class="pri">Unlock</button></div></form></dialog>`);

let tab=LS.get('sublab-nui-tab')||'car',open=!PHONE;

function mount(){
 D.body.append(top,dock,lockDlg,back);
 if(PHONE){D.body.append(home);home.querySelector('.nh-knob').append(knob)}else D.body.append(knob);
 // ticks
 const g=$('nkTicks');let s='';for(let i=0;i<41;i++)s+=`<line x1="100" y1="5" x2="100" y2="15" stroke-width="2.8" stroke-linecap="round" transform="rotate(${-135+i*6.75} 100 100)"/>`;g.innerHTML=s;
 // tabs
 const tb=dock.querySelector('.nd-tabs');tb.innerHTML=TABS.map(t=>`<button type="button" role="tab" data-tab="${t.id}">${t.n}</button>`).join('');
 tb.onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;LS.set('sublab-nui-tab',tab);render(true)}};
 dock.querySelector('.nd-all').onclick=()=>{H.classList.toggle('nui-all');};
 dock.querySelector('.nd-done').onclick=()=>showDock(false);
 D.addEventListener('click',e=>{const b=e.target.closest('#nuiTop [data-go],#nuiHome [data-go],#nuiTop [data-act],#nuiHome [data-act]');if(!b)return;
   if(b.dataset.go){const t=$(b.dataset.go);t&&t.click();if(b.dataset.go==='tCar'&&!PHONE)showDock(true);return}
   act(b.dataset.act)});
 back.onclick=()=>{const t=$('tCar');t&&t.click()};
 dock.querySelector('.nd-body').addEventListener('click',onBody);
 dock.querySelector('.nd-body').addEventListener('input',onBodyInput);
 dock.querySelector('.nd-body').addEventListener('change',onBodyInput);
 const bodyEl=dock.querySelector('.nd-body');
 // mouse wheel scrolls sideways: the row under the pointer first, then the whole bar
 dock.addEventListener('wheel',e=>{if(PHONE||e.ctrlKey)return;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!d)return;
   const tabs=e.target.closest('.nd-tabs');if(tabs){tabs.scrollLeft+=d;e.preventDefault();return}
   const lst=e.target.closest('.ng-list');if(lst&&Math.abs(e.deltaY)>=Math.abs(e.deltaX)&&lst.scrollHeight>lst.clientHeight)return;
   const row=e.target.closest('.ng-row');for(const el of [row,bodyEl]){if(!el)continue;const m=el.scrollWidth-el.clientWidth;if(m<=1)continue;if((d>0&&el.scrollLeft<m-1)||(d<0&&el.scrollLeft>0)){el.scrollLeft+=d*1.2;e.preventDefault();arrows();return}}},{passive:false});
 // click and drag to scroll
 let dr=null,moved=false;
 dock.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;if(e.target.closest('input,.ng-arr,.nd-all'))return;const el=e.target.closest('.ng-row,.nd-tabs')||bodyEl;
   const pick=el=>{for(let x=el;x&&x!==dock;x=x.parentElement)if((x.classList.contains('ng-row')||x.classList.contains('nd-tabs')||x===bodyEl)&&x.scrollWidth-x.clientWidth>1)return x;return null};
   const t=pick(el);if(!t)return;dr={el:t,x:e.clientX,s:t.scrollLeft,id:e.pointerId};moved=false});
 window.addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;const dx=e.clientX-dr.x;if(!moved&&Math.abs(dx)>6){moved=true;dock.classList.add('dragging')}if(moved){dr.el.scrollLeft=dr.s-dx;arrows()}});
 window.addEventListener('pointerup',()=>{if(dr&&moved)setTimeout(()=>{moved=false},0);dr=null;dock.classList.remove('dragging')});
 dock.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
 // arrow buttons
 dock.addEventListener('click',e=>{const a=e.target.closest('.ng-arr,.nd-arr');if(!a)return;e.stopPropagation();const el=a.classList.contains('nd-arr')?bodyEl:a.parentElement.querySelector('.ng-row');el.scrollBy({left:(a.classList.contains('l')?-1:1)*Math.max(200,el.clientWidth*.8),behavior:'smooth'});setTimeout(arrows,400)});
 dock.addEventListener('scroll',()=>arrows(),true);window.addEventListener('resize',arrows);
 // knob
 const hit=knob.querySelector('.nk-hit');let drag=null;
 const angleOf=e=>{const r=hit.getBoundingClientRect();return Math.atan2(e.clientX-(r.left+r.width/2),-(e.clientY-(r.top+r.height/2)))*180/Math.PI};
 hit.addEventListener('pointerdown',e=>{drag={a:angleOf(e),v:+val('tone.vol')||0};hit.setPointerCapture(e.pointerId);e.preventDefault()});
 hit.addEventListener('pointermove',e=>{if(!drag)return;let a=angleOf(e),d=a-drag.a;if(d>180)d-=360;if(d<-180)d+=360;drag.a=a;drag.v=Math.max(0,Math.min(1,drag.v+d/270));setK('tone.vol',drag.v.toFixed(2));drawKnob()});
 const end=()=>{drag=null};hit.addEventListener('pointerup',end);hit.addEventListener('pointercancel',end);
 hit.addEventListener('wheel',e=>{e.preventDefault();setK('tone.vol',Math.max(0,Math.min(1,(+val('tone.vol')||0)-Math.sign(e.deltaY)*.03)).toFixed(2));drawKnob()},{passive:false});
 hit.addEventListener('keydown',e=>{const d={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05}[e.key];if(d){e.preventDefault();setK('tone.vol',Math.max(0,Math.min(1,(+val('tone.vol')||0)+d)).toFixed(2));drawKnob()}});
 $('nkPlay').onclick=()=>{const p=$('play');p&&p.click();setTimeout(drawKnob,60)};
 lockDlg.querySelector('#nlNo').onclick=()=>lockDlg.close();
 D.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#nuiDock'))return;soon()},true);
 D.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#nuiDock'))return;soon()},true);
 new MutationObserver(()=>{syncMode()}).observe(D.body,{attributes:true,attributeFilter:['data-tab','class']});
 new MutationObserver(()=>{setTimeout(()=>render(true),60)}).observe(H,{attributes:true,attributeFilter:['lang']});
 syncMode();render(true);setInterval(tick,120);drawKnob();
}
let soonT=0;function soon(){clearTimeout(soonT);soonT=setTimeout(()=>{render(false)},80)}

function act(a){
 if(a==='menu'){$('menuBtn')&&$('menuBtn').click();return}
 if(a==='look'){$('lookBtn')&&$('lookBtn').click();return}
 if(a==='build'){const t=$('tCar');t&&D.body.dataset.tab!=='car'&&t.click();showDock(true);return}
 if(a==='garage'||a==='friends'){const want=a==='garage'?'Garage':'Drive with friends';$('menuBtn')&&$('menuBtn').click();setTimeout(()=>{const b=[...D.querySelectorAll('#slDlg button')].find(x=>x.textContent.includes(want));b&&b.click()},60)}
}
function showDock(v){open=v;H.classList.toggle('nui-open',v);if(v)render(true)}

/* mode = which game screen is up */
function syncMode(){
 const t=D.body.dataset.tab||'car',bc=D.body.classList,drv=bc.contains('driving')||t==='drive';
 H.dataset.nuiMode=drv?'drive':bc.contains('place')?'place':bc.contains('room')?'room':t;
 title();
 const bt=back.querySelector('span');if(bt)bt.textContent=t==='car'?'Build':'Back';
 for(const b of top.querySelectorAll('[data-go]'))b.setAttribute('aria-pressed',String($(b.dataset.go)?.getAttribute('aria-selected')==='true'));
}

/* ---------- render the dock ---------- */
let lastTab='';
function render(full){
 const body=dock.querySelector('.nd-body');
 for(const b of dock.querySelectorAll('[data-tab]'))b.setAttribute('aria-selected',String(b.dataset.tab===tab));
 const def=TABS.find(t=>t.id===tab)||TABS[0];
 if(full||lastTab!==tab||body.dataset.sig!==sig(def)){
   const keep=[...body.querySelectorAll('.ng-row')].map(r=>r.scrollLeft),keepY=body.scrollTop;
   body.innerHTML=def.g.map((g,i)=>group(g,i)).filter(Boolean).join('')||'<p class="nd-none">Nothing to change here on this car.</p>';
   body.dataset.sig=sig(def);
   if(lastTab===tab){[...body.querySelectorAll('.ng-row')].forEach((r,i)=>{if(keep[i])r.scrollLeft=keep[i]});body.scrollTop=keepY}
   lastTab=tab;
   if(full)requestAnimationFrame(()=>{syncState();for(const r of body.querySelectorAll('.ng-row')){const on=r.querySelector('[aria-pressed=true]');if(!on)continue;const a=on.getBoundingClientRect(),b=r.getBoundingClientRect();if(a.right>b.right||a.left<b.left)r.scrollLeft+=a.left-b.left-16}});
 }
 syncState();title();requestAnimationFrame(arrows);
 const at=dock.querySelector(`[data-tab="${tab}"]`);if(full&&at&&at.scrollIntoView)at.scrollIntoView({block:'nearest',inline:'nearest'});
}
const sig=def=>def.g.map(g=>{const ks=g.k?[g.k]:g.ks||[];return ks.map(k=>{const e=K(k);return e?(shown(e)?1:0)+(e.tagName==='SELECT'?':'+[...e.options].filter(o=>!o.hidden&&!o.disabled).length:''):'x'}).join(',')+(g.if?String(val(g.if)):'')}).join('|')+(tab==='themes'?opened():'')+(tab==='car'?SHIRT.on+SHIRT.color:'')+(tab==='paint'||tab==='wheels'?val('car.color')+val('car.dc'):'');

function group(g,i){
 if(g.if&&!val(g.if))return '';
 if(g.t==='tiles'){const e=K(g.k);if(!e||e.tagName!=='SELECT'||!shown(e))return '';
   const opts=[...e.options].filter(o=>!o.hidden&&!o.disabled);if(opts.length<2)return '';
   const c=val('car.color')||'#8a0f1e',d=val('car.dc')||'#f1efe9';
   const tiles=opts.map((o,j)=>{let art='',txt=short(tr(o.textContent));
     if(g.art==='car')art=carSvg(CARKIND[o.value]||'sedan',o.value===e.value?c:'#9aa0ab')+',linear-gradient(160deg,#2a2e37,#16181d)';
     else if(g.art==='finish')art=ART.finish(c)[o.value];
     else if(g.art==='dz')art=ART.dz(c,d)[o.value];
     else if(g.art&&ART[g.art])art=ART[g.art][o.value];
     if(g.num){const n=+o.value;txt=(NUM[n]||n)+'';}
     const big=!art;if(!art)art=genArt(g.k,o.value,j);
     return `<button type="button" class="ng-tile${big?' txt':''}" data-k="${g.k}" data-v="${esc(o.value)}"><span class="ng-art" style="background:${art}">${big?`<i>${esc(g.num?o.value:txt.split(' ')[0])}</i>`:''}</span><span class="ng-n">${esc(txt)}</span></button>`}).join('');
   const btn=g.btn&&$(g.btn)?`<button type="button" class="ng-extra" data-click="${g.btn}">${esc(g.btnN)}</button>`:'';
   return `<section class="ng ng-tiles"><h3>${esc(g.h)}${btn}</h3>${sc(`<div class="ng-row">${tiles}</div>`)}</section>`}
 if(g.t==='dots'){const e=K(g.k);if(!e||!shown(e))return '';
   const dots=g.pal.map(c=>`<button type="button" class="ng-dot" data-k="${g.k}" data-v="${c}" aria-label="${c}" style="background:${c}"></button>`).join('')+`<label class="ng-dot ng-pick" aria-label="Any color"><input type="color" data-pick="${g.k}" value="${esc(e.value)}"></label>`;
   return `<section class="ng ng-dots"><h3>${esc(g.h)}</h3><div class="ng-row">${dots}</div></section>`}
 if(g.t==='toggles'){const items=g.ks.map(k=>{if(k==='#shirt')return `<button type="button" class="ng-tog" data-shirt="1"><i></i>T-shirt on the back window</button>`;const e=K(k);if(!e||!shown(e))return '';const lb=short(tr((e.closest('label')||{}).textContent||k)).replace(/:.*$/,'').slice(0,44);return `<button type="button" class="ng-tog" data-k="${k}"><i></i>${esc(lb)}</button>`}).join('');
   if(!items)return '';return `<section class="ng ng-togs"><h3>${esc(g.h)}</h3><div class="ng-col">${items}</div></section>`}
 if(g.t==='range'){const e=K(g.k);if(!e||!shown(e)||e.type!=='range')return '';
   return `<section class="ng ng-range"><h3>${esc(g.h)} <output data-out="${g.k}"></output></h3><input type="range" data-r="${g.k}" min="${e.min}" max="${e.max}" step="${e.step}" value="${esc(e.value)}"></section>`}
 if(g.t==='texts'){const items=g.ks.map(k=>{const e=K(k);if(!e||!shown(e))return '';return `<input type="text" data-t="${k}" maxlength="${e.maxLength>0?e.maxLength:24}" placeholder="${esc(e.placeholder||'')}" value="${esc(e.value)}">`}).join('');
   return items?`<section class="ng ng-texts"><h3>${esc(g.h)}</h3>${items}</section>`:''}
 if(g.t==='hz'){const hz=$('hz');if(!hz)return '';const pre=[20,25,30,33,40,45,50,60,80];
   return `<section class="ng ng-hz"><h3>Frequency</h3><div class="ng-hzl"><button type="button" data-hz="-1" aria-label="Lower">−</button><input type="number" data-hzin min="1" max="20000" value="${esc(hz.value)}"><span>Hz</span><button type="button" data-hz="1" aria-label="Higher">+</button></div><div class="ng-row ng-chips">${pre.map(h=>`<button type="button" class="ng-chip" data-hzv="${h}">${h}</button>`).join('')}</div></section>`}
 if(g.t==='song'){const f=$('file'),d=$('folder');if(!f)return '';
   return `<section class="ng ng-song"><h3>Your music</h3><div class="ng-col"><button type="button" class="ng-tog plain" data-click="file">Load a song</button>${d?'<button type="button" class="ng-tog plain" data-click="folder">Open a music folder</button>':''}<button type="button" class="ng-tog plain" data-act="phone">Phone (Spotify, YouTube)</button></div></section>`}
 if(g.t==='shirtc'){if(!SHIRT.on)return '';const pal=['#f1efe9','#16171b','#c8141c','#1f4fd8','#e0a21a','#19ff4e','#ff2fb0'];return `<section class="ng ng-dots"><h3>T-shirt color</h3><div class="ng-row">${pal.map(c=>`<button type="button" class="ng-dot" data-shirtc="${c}" aria-label="${c}" aria-pressed="${String(SHIRT.color===c)}" style="background:${c}"></button>`).join('')}</div></section>`}
 if(g.t==='songs'){if(!SONGS){loadSongs();return ''}if(!SONGS.length)return '';
   return `<section class="ng ng-songs"><h3>Songs</h3><div class="ng-list">${SONGS.map((x,i)=>`<button type="button" class="ng-song" data-song="${i}"><i></i><b>${esc(x.t)}</b><span>${esc(x.d||'')}</span></button>`).join('')}</div></section>`}
 if(g.t==='themes'){const cur=val('car.model');
   const tl=THEMES.map(t=>{const lk=t.lock&&!opened();const carN=t.car?short(tr((K('car.model')&&[...K('car.model').options].find(o=>o.value===t.car)||{}).textContent||'')):tr('Any car');
     return `<button type="button" class="ng-tile ng-theme${lk?' locked':''}" data-theme="${t.id}"><span class="ng-art" style="background:${t.art}">${lk?`<b class="ng-lock">${ico.lock}</b>`:''}</span><span class="ng-n">${esc(t.n)}</span><span class="ng-s">${esc(carN)}</span></button>`}).join('');
   return `<section class="ng ng-tiles ng-wide"><h3>Themes <small>one for every car, tap to put it on</small></h3>${sc(`<div class="ng-row ng-grid">${tl}</div>`)}</section>`}
 return '';
}
const sc=h=>`<div class="ng-sc"><button type="button" class="ng-arr l" aria-label="Scroll left" tabindex="-1">‹</button>${h}<button type="button" class="ng-arr r" aria-label="Scroll right" tabindex="-1">›</button></div>`;
function arrows(){for(const w of dock.querySelectorAll('.ng-sc')){const r=w.querySelector('.ng-row');const m=r.scrollWidth-r.clientWidth;w.classList.toggle('can-l',r.scrollLeft>2);w.classList.toggle('can-r',m>2&&r.scrollLeft<m-2)}const b=dock.querySelector('.nd-body');const m=b.scrollWidth-b.clientWidth;dock.classList.toggle('can-l',b.scrollLeft>2);dock.classList.toggle('can-r',m>2&&b.scrollLeft<m-2)}
let SONGS=null,songsP=null;function loadSongs(){if(songsP||!window.SLU||!SLU.songs)return;songsP=SLU.songs().then(l=>{SONGS=l||[];render(true)}).catch(()=>{SONGS=[]})}
function syncState(){
 const body=dock.querySelector('.nd-body');
 for(const b of body.querySelectorAll('.ng-tile[data-k],.ng-dot[data-k],.ng-tog[data-k],.ng-chip[data-k]')){const v=val(b.dataset.k);
   b.setAttribute('aria-pressed',String(b.classList.contains('ng-tog')?!!v:String(v).toLowerCase()===String(b.dataset.v).toLowerCase()))}
 const sh=body.querySelector('[data-shirt]');if(sh)sh.setAttribute('aria-pressed',String(SHIRT.on));
 for(const r of body.querySelectorAll('[data-r]')){const v=val(r.dataset.r);if(D.activeElement!==r&&v!=null)r.value=v;const o=body.querySelector(`[data-out="${r.dataset.r}"]`);const src=D.querySelector(`output[data-for="${r.dataset.r}"]`);if(o)o.textContent=src&&src.textContent?src.textContent:fmt(r)}
 for(const t of body.querySelectorAll('[data-t]'))if(D.activeElement!==t)t.value=val(t.dataset.t)||'';
 for(const p of body.querySelectorAll('[data-pick]'))if(D.activeElement!==p){const v=val(p.dataset.pick);if(v)p.value=v;const lab=p.parentElement,inPal=[...body.querySelectorAll(`.ng-dot[data-k="${p.dataset.pick}"]`)].some(d=>d.getAttribute('aria-pressed')==='true');lab.setAttribute('aria-pressed',String(!inPal));lab.style.setProperty('--pc',v||'#888')}
 {const pl=window.SLU&&SLU.A&&SLU.A.playing,now=window.SLU?SLU.nowSong:-1;for(const b of body.querySelectorAll('.ng-song'))b.setAttribute('aria-pressed',String(!!pl&&+b.dataset.song===now))}
 const hz=body.querySelector('[data-hzin]');if(hz&&D.activeElement!==hz)hz.value=$('hz')?.value||'';
 for(const c of body.querySelectorAll('[data-hzv]'))c.setAttribute('aria-pressed',String(+c.dataset.hzv===+($('hz')?.value)));
 for(const t of body.querySelectorAll('[data-theme]'))t.setAttribute('aria-pressed',String(LS.get('sublab-nui-theme')===t.dataset.theme));
}
const fmt=r=>{const v=+r.value;if(r.dataset.r==='tone.amp')return v.toLocaleString()+' W';if(+r.max<=1)return Math.round(v*100)+'%';return String(v)};

function onBody(e){
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.k&&b.dataset.v!=null){const k=b.dataset.k,v=b.dataset.v;setK(k,v);render(false);setTimeout(()=>{const now=val(k);if(now!=null&&String(now).toLowerCase()!==String(v).toLowerCase()){const fn=$('fitNote')?.textContent.trim();toast(fn||"That one won't work with the rest of this build.")}},250);return}
 if(b.dataset.k&&b.classList.contains('ng-tog')){setK(b.dataset.k,!val(b.dataset.k));render(false);return}
 if(b.dataset.shirt){SHIRT.toggle();render(true);return}
 if(b.dataset.shirtc){SHIRT.color=b.dataset.shirtc;LS.set('sublab-shirt-c',SHIRT.color);if(SHIRT.mesh)SHIRT.mesh.material.color.set(SHIRT.color);render(true);return}
 if(b.dataset.click){const t=$(b.dataset.click);t&&t.click();setTimeout(()=>render(false),200);return}
 if(b.dataset.act==='phone'){$('phoneBtn')&&$('phoneBtn').click();return}
 if(b.dataset.hz){const h=$('hz');if(h){setK(h,Math.max(1,(+h.value||30)+(+b.dataset.hz)));render(false)}return}
 if(b.dataset.hzv){const h=$('hz');if(h){setK(h,b.dataset.hzv);render(false)}return}
 if(b.dataset.theme){theme(b.dataset.theme);return}
}
function onBodyInput(e){
 const t=e.target;e.stopPropagation();
 if(t.dataset.r){setK(t.dataset.r,t.value);const o=dock.querySelector(`[data-out="${t.dataset.r}"]`);if(o){const src=D.querySelector(`output[data-for="${t.dataset.r}"]`);o.textContent=src&&src.textContent?src.textContent:fmt(t)}}
 else if(t.dataset.t){setK(t.dataset.t,t.value)}
 else if(t.dataset.pick){setK(t.dataset.pick,t.value);if(e.type==='change')render(false)}
 else if(t.hasAttribute('data-hzin')&&e.type==='change'){setK($('hz'),t.value)}
}

/* ---------- themes ---------- */
async function theme(id){
 const t=THEMES.find(x=>x.id===id);if(!t)return;
 if(t.lock&&!opened()){askCode(t);return}
 if(t.car&&val('car.model')!==t.car){setK('car.model',t.car);toast(`Loading the ${short(tr([...K('car.model').options].find(o=>o.value===t.car)?.textContent||'car'))}…`);await waitCar()}
 for(let pass=0;pass<3;pass++){let miss=0;for(const [k,v] of Object.entries(t.set)){const e=K(k);if(!e)continue;const cur=e.type==='checkbox'?e.checked:e.value;if(String(cur).toLowerCase()===String(v).toLowerCase())continue;miss++;setK(e,v);await new Promise(r=>setTimeout(r,12))}if(!miss)break;await new Promise(r=>setTimeout(r,350))}
 LS.set('sublab-nui-theme',t.id);toast(`${t.n} is on`);render(true);
}
function waitCar(){return new Promise(res=>{let n=0;const iv=setInterval(()=>{n++;const ok=D.body.dataset.model==='ok';if((ok&&n>3)||n>150){clearInterval(iv);setTimeout(res,250)}},100)})}
function askCode(t){
 lockDlg.querySelector('#nlWhat').textContent=`${t.n} only opens with its passcode.`;const inp=lockDlg.querySelector('#nlCode');inp.value='';inp.placeholder='Passcode';
 lockDlg.querySelector('form').onsubmit=ev=>{ev.preventDefault();if(mkHash(inp.value)===MK){LS.set('sublab-mk',MK);lockDlg.close();toast('Unlocked!');render(true);theme(t.id)}else{inp.value='';inp.placeholder='Wrong passcode';inp.focus()}};
 lockDlg.showModal();setTimeout(()=>inp.focus(),50);
}
function toast(m){const S=window.SLU;if(S&&S.toast)S.toast(m,2200)}

/* ---------- title, dB, knob ---------- */
function title(){
 const m=K('car.model'),t=D.body.dataset.tab;let name='Sub Lab',sub='';
 if(m&&t!=='sub'){name=short(tr(m.options[m.selectedIndex]?.textContent||''))}
 const n=+val('box.n')||1,sz=val('sub.size')||'12',bt=K('box.type');
 const en=(H.lang||'en').startsWith('en');sub=(en?`${NUM[n]||n} ${sz}${n>1?'s':''}`:`${n}× ${sz}"`)+(bt?`, ${short(tr(bt.options[bt.selectedIndex]?.textContent||'')).toLowerCase()}`:'');
 if(t==='sub'){name=short(tr(K('sub.style')?.selectedOptions[0]?.textContent||'Your sub'));sub=`${sz}" sub`}
 const md=H.dataset.nuiMode;if(md==='place'){name=tr('Places');sub=''}else if(md==='room'){name=tr('Bedroom');sub=''}
 $('nuiCar').textContent=name;$('nuiSub').textContent=sub;
}
function drawKnob(){
 const v=Math.max(0,Math.min(1,+val('tone.vol')||0)),n=Math.round(v*40);
 const ticks=$('nkTicks').children;for(let i=0;i<ticks.length;i++)ticks[i].setAttribute('stroke',i<=n&&v>0?'#ff4a26':'#3a404c');
 $('nkNeedle').setAttribute('transform',`rotate(${-135+v*270} 100 100)`);
 knob.querySelector('.nk-hit').setAttribute('aria-valuenow',Math.round(v*100));
 const on=$('play')?.getAttribute('aria-pressed')==='true';const p=$('nkPlay');p.innerHTML=on?ico.pause:ico.play;p.setAttribute('aria-label',on?'Stop':'Play');knob.classList.toggle('on',on);
}
let lastDb='';
function tick(){
 const d=$('dbNum')?.textContent||'0.0';if(d!==lastDb){lastDb=d;const v=parseFloat(d)||0,col=v>=150?'#ff4a26':v>=130?'#ffc21a':v>=100?'#19ff4e':'#f4f5f7';
   for(const id of['nkDb','nhDb']){const e=$(id);if(e){e.textContent=d;e.style.color=col}}
   const l=$('nhLine');if(l)l.textContent=v<1?'Tap play, then turn the knob':v<120?'Getting there':v<140?'Now it hits':v<155?'Shaking the block':'Windows are in danger'}
 drawKnob();if(tab==='sound'&&(open||!PHONE))syncState();
}

/* ---------- floating t-shirt on the back window ---------- */
const SHIRT={on:LS.get('sublab-shirt')==='1',color:LS.get('sublab-shirt-c')||'#f1efe9',mesh:null,carRef:null,t:0,lift:0,drop:0,prevK:0,
 toggle(){this.on=!this.on;LS.set('sublab-shirt',this.on?'1':'0');this.sync();toast(this.on?'T-shirt is on the back window. Play some bass.':'T-shirt is off')},
 sync(){const U=window.SLU&&SLU.A;if(!U||!U.THREE)return;if(!this.on){this.kill();return}
   const car=U.car;if(!car||!car.root)return;if(this.mesh&&this.carRef===car.root&&this.mesh.parent)return;this.kill();this.carRef=car.root;try{this.build(U)}catch(e){console.warn('shirt',e)}},
 kill(){if(this.mesh){this.mesh.removeFromParent();this.mesh.geometry.dispose();this.mesh.material.dispose();this.mesh=null}},
 build(U){const TH=U.THREE,root=U.car.root;root.updateMatrixWorld(true);
   const cb=new TH.Box3().setFromObject(U.car.body||root),cc=cb.getCenter(new TH.Vector3()),size=cb.getSize(new TH.Vector3());
   // which way is the back: the trunk lid side, else the long axis side away from the camera's default
   const ax=size.x>=size.z?'x':'z';let rear=-1;
   {let vote=0;if(U.trunkSpot&&U.trunkSpot.getWorldPosition){const w=U.trunkSpot.getWorldPosition(new TH.Vector3());if(Math.abs(w[ax]-cc[ax])>size[ax]*.3)vote=Math.sign(w[ax]-cc[ax])*5}
     if(!vote)root.traverse(m=>{if(!m.isMesh)return;const nm=((m.userData&&m.userData.mn)||m.name||'').toLowerCase();if(/tail|brake|reverse/.test(nm)&&!/head/.test(nm)){const c=new TH.Box3().setFromObject(m).getCenter(new TH.Vector3());vote+=Math.sign(c[ax]-cc[ax])}});
     if(vote)rear=Math.sign(vote);else if(U.car.lid){const lb=new TH.Box3().setFromObject(U.car.lid);if(!lb.isEmpty())rear=Math.sign(lb.getCenter(new TH.Vector3())[ax]-cc[ax])||-1}}
   // measure with the trunk or hatch shut, so a back window that lifts with the hatch is found too
   const lid=U.car.lid,lq=lid?lid.quaternion.clone():null,movers=[];
   if(lid)lid.traverse(o=>{if(!o.isMesh)movers.push([o,o.quaternion.clone()])});for(const d of U.car.doors||[])if(d&&d.g)movers.push([d.g,d.g.quaternion.clone()]);
   for(const [o] of movers)o.rotation.set(0,0,0);root.updateMatrixWorld(true);
   const unmove=()=>{for(const [o,q] of movers)o.quaternion.copy(q);root.updateMatrixWorld(true)};
   const R=new TH.Vector3();R[ax]=rear;
   // collect glass triangles that face backwards
   const tris=[];let best=null;
   root.traverse(m=>{if(!m.isMesh||!m.geometry||!m.geometry.attributes.position)return;const mat=Array.isArray(m.material)?m.material[0]:m.material;if(!mat)return;
     const nm=((m.userData&&m.userData.mn)||m.name||'').toLowerCase();if(!(/glass|window|windshield/.test(nm)||(mat.transparent&&mat.opacity<.75&&mat.opacity>.05)))return;if(/light|lamp|beam|signal|reflector|lens|mirror|fog|gauge|marker|etki_glass|tail|brake|reverse|head/.test(nm))return;
     const p=m.geometry.attributes.position,ix=m.geometry.index,cnt=ix?ix.count:p.count,a=new TH.Vector3(),b=new TH.Vector3(),c=new TH.Vector3(),n=new TH.Vector3(),ab=new TH.Vector3(),ac=new TH.Vector3();
     for(let i=0;i<cnt;i+=3){const i0=ix?ix.getX(i):i,i1=ix?ix.getX(i+1):i+1,i2=ix?ix.getX(i+2):i+2;
       a.fromBufferAttribute(p,i0).applyMatrix4(m.matrixWorld);b.fromBufferAttribute(p,i1).applyMatrix4(m.matrixWorld);c.fromBufferAttribute(p,i2).applyMatrix4(m.matrixWorld);
       ab.subVectors(b,a);ac.subVectors(c,a);n.crossVectors(ab,ac);const ar=n.length()/2;if(ar<1e-4)continue;n.normalize();
       const cen=new TH.Vector3().add(a).add(b).add(c).divideScalar(3);if(cen.y<cb.min.y+size.y*.5)continue;
       const facing=Math.abs(n.dot(R)),side=n.dot(R)*Math.sign((cen[ax]-cc[ax])*rear);
       const fn=n.clone().multiplyScalar(Math.sign(n.dot(R))||1);if(fn.dot(R)>.5&&fn.y>-.2&&fn.y<.9&&(cen[ax]-cc[ax])*rear>size[ax]*.12)tris.push({cen,n:fn,ar,m,d:(cen[ax]-cc[ax])*rear})}});
   if(!tris.length){unmove();return}
   const maxD=Math.max(...tris.map(t=>t.d)),win=tris.filter(t=>t.d>maxD-size[ax]*.12);
   let A=0;const cen=new TH.Vector3(),nrm=new TH.Vector3(),bb=new TH.Box3();for(const t of win){A+=t.ar;cen.addScaledVector(t.cen,t.ar);nrm.addScaledVector(t.n,t.ar);bb.expandByPoint(t.cen)}cen.divideScalar(A);nrm.normalize();
   const host=win.sort((x,y)=>y.ar-x.ar)[0].m;
   // window frame: up runs along the glass, across runs sideways
   const across=new TH.Vector3(ax==='x'?0:1,0,ax==='x'?1:0),up=new TH.Vector3().crossVectors(nrm,across).normalize();if(up.y<0)up.negate();
   const wbs=bb.getSize(new TH.Vector3()),wide=Math.max(18,Math.abs(ax==='x'?wbs.z:wbs.x)),tall=Math.max(10,Math.hypot(wbs.y,wbs[ax]));
   const sw=Math.min(20,wide*.36),sh=sw*1.15;this.tall=tall;this.sh=sh;
   // shirt shape (centered, 1 unit wide)
   const S=new TH.Shape();const P=[[-.2,.5],[-.36,.47],[-.5,.3],[-.42,.2],[-.31,.27],[-.31,-.5],[.31,-.5],[.31,.27],[.42,.2],[.5,.3],[.36,.47],[.2,.5],[.12,.44],[0,.41],[-.12,.44]];
   S.moveTo(P[0][0],P[0][1]);for(const q of P.slice(1))S.lineTo(q[0],q[1]);S.closePath();
   const geo=new TH.ShapeGeometry(S,6);geo.scale(sw,sh/1.0*1,1);
   // more vertices so it can ripple
   const g2=geo.toNonIndexed?geo.toNonIndexed():geo;this.base=Float32Array.from(g2.attributes.position.array);
   const mat=new TH.MeshStandardMaterial({color:this.color,roughness:.95,side:TH.DoubleSide});
   const mesh=new TH.Mesh(g2,mat);mesh.name='nui-shirt';mesh.castShadow=false;
   // place it just inside the glass, bottom edge at the bottom of the window
   const basis=new TH.Matrix4().makeBasis(across.clone(),up.clone(),nrm.clone());
   const q=new TH.Quaternion().setFromRotationMatrix(basis);
   this.dbg={cen:cen.toArray(),nrm:nrm.toArray(),up:up.toArray(),wide,tall,sw,sh,n:win.length,rear,ax};this.world={pos:cen.clone().addScaledVector(nrm,-1.2).addScaledVector(up,-tall*.5+sh*.5),q,up:up.clone()};
   host.add(mesh);this.mesh=mesh;this.host=host;this.local=null;this.place(0);{const v=new TH.Vector3();host.getWorldScale(v);this.hs=v.x||1}
   // keep the shirt's place on the glass in the glass's own space, then let the hatch move it
   if(movers.length){host.updateMatrixWorld(true);const inv=host.matrixWorld.clone().invert();const hq=new TH.Quaternion();host.getWorldQuaternion(hq);this.local={pos:this.world.pos.clone().applyMatrix4(inv),q:hq.clone().invert().multiply(this.world.q),up:this.world.up.clone().transformDirection(inv)};unmove()}else this.local=null;
 },
 place(off){const m=this.mesh,h=this.host;if(!m||!h)return;if(this.local){const L=this.local;m.position.copy(L.pos).addScaledVector(L.up,off/(this.hs||1));m.quaternion.copy(L.q);return}h.updateMatrixWorld(true);
   const wp=this.world.pos.clone().addScaledVector(this.world.up,off);const inv=h.matrixWorld.clone().invert();
   m.position.copy(wp.applyMatrix4(inv));const hq=new (window.SLU.A.THREE.Quaternion)();h.getWorldQuaternion(hq);m.quaternion.copy(hq.invert().multiply(this.world.q));
   const s=new (window.SLU.A.THREE.Vector3)();h.getWorldScale(s);m.scale.set(1/s.x,1/s.y,1/s.z)},
 frame(dt){if(!this.on)return;this.sync();if(!this.mesh)return;const U=SLU.A;
   let env=0;const an=U.bassAn;if(an&&U.playing){if(!this.buf||this.buf.length!==an.fftSize)this.buf=new Float32Array(an.fftSize);an.getFloatTimeDomainData(this.buf);let q=0;for(let i=0;i<this.buf.length;i++)q+=this.buf[i]*this.buf[i];env=Math.sqrt(q/this.buf.length)}
   this.mx=Math.max(env,(this.mx||.05)*(1-dt*.2));this.slow=(this.slow||0)+(env-(this.slow||0))*Math.min(1,dt*2.5);this.cool=(this.cool||0)-dt;
   // a hit: the bass jumps up fast. The shirt drops on each hit, then the pressure floats it back up
   if(env>this.slow*1.18+.01&&this.cool<=0){this.drop=1;this.cool=.18}
   this.drop=Math.max(0,this.drop-dt*3.2);
   const loud=Math.max(0,Math.min(1,((+U.dbS||0)-100)/38))*(U.playing?1:0),nv=env/Math.max(.02,this.mx),lvl=loud*(.55+.45*nv);
   const target=lvl*Math.max(0,this.tall-this.sh*.55)*(1-this.drop*.5);
   this.lift+=(target-this.lift)*Math.min(1,dt*(target>this.lift?2.6:9));this.t+=dt*(2+lvl*12);
   this.place(this.lift);
   const p=this.mesh.geometry.attributes.position,a=p.array,b=this.base,amp=.12+lvl*1.1;
   for(let i=0;i<a.length;i+=3){a[i+2]=b[i+2]+Math.sin(this.t+b[i]*.35+b[i+1]*.22)*amp*(.4+(b[i+1]/this.sh+.5))*.6}
   p.needsUpdate=true;this.mesh.rotation.z=Math.sin(this.t*.37)*.05*lvl}
};
window.__nuiShirt=SHIRT;
let lastF=performance.now();function loop(){const n=performance.now(),dt=Math.min(.05,(n-lastF)/1000);lastF=n;try{SHIRT.frame(dt)}catch(e){}try{fitCam()}catch(e){}requestAnimationFrame(loop)}
/* tall phone screens: pull the camera back so the whole car fits */
function fitCam(){const c=window.SLU&&SLU.A&&SLU.A.cam;if(!c||!c.isPerspectiveCamera)return;const z=c.aspect<.85?Math.max(.42,Math.min(1,c.aspect/.95)):1;if(Math.abs(c.zoom-z)>.005){c.zoom=z;c.updateProjectionMatrix()}}

/* ---------- start once the app is ready ---------- */
function ready(){return $('carModel')&&$('play')&&$('dbNum')&&window.SLU&&SLU.A}
addStyle();
(function wait(n){if(ready()&&D.body){for(const t of D.querySelectorAll('.tut,.tut-hl'))t.remove();mount();H.classList.add('nui-ready');requestAnimationFrame(loop);return}setTimeout(()=>wait(n+1),n<100?50:150)})(0);


/* ---------- style ---------- */
function addStyle(){(D.head||H).append(el(`<style id="nuiCss">
html.nui{--n-bg:#0b0c0f;--n-pan:#15171c;--n-well:#1b1e25;--n-ink:#f4f5f7;--n-mute:#c3c8d1;--n-dim:#8a909b;--n-acc:#ff4a26;--n-r:18px}
html.nui body{background:var(--n-bg)}
html.nui header{display:none!important}
html.nui #amp{display:none!important}
html.nui main{display:block!important}
html.nui #view{position:fixed!important;left:0;right:0;top:0;bottom:0;height:auto!important;width:auto!important;max-height:none!important;border-radius:0!important;margin:0!important;z-index:1}
html.nui #panel{position:fixed!important;right:0;top:0;bottom:0;width:min(440px,100vw)!important;max-height:none!important;z-index:70;transform:translateX(105%);transition:transform .28s ease;overflow:auto!important;background:var(--panel,#141417);box-shadow:-20px 0 60px rgba(0,0,0,.5);display:block!important}
html.nui.nui-all #panel{transform:none}
html.nui #dbm,html.nui #hud{display:none!important}
html.nui-pc #banner{top:96px!important;left:36px!important;right:auto!important;max-width:520px}html.nui-phone #banner{top:calc(max(18px,env(safe-area-inset-top)) + 96px)!important;left:14px!important;right:14px!important;max-width:none}
html.nui #views{top:auto!important}
.nui-classic{display:none!important}
html.nui .tut,html.nui .tut-hl{display:none!important}
html.nui:not(.nui-ready) #panel,html.nui:not(.nui-ready) #views,html.nui:not(.nui-ready) #recBtn,html.nui:not(.nui-ready) #photoBtn,html.nui:not(.nui-ready) #phoneBtn,html.nui:not(.nui-ready) #banner,html.nui:not(.nui-ready) #loadCard{visibility:hidden!important}
html.nui #panel{visibility:hidden}html.nui.nui-all #panel{visibility:visible}
#nuiTop,#nuiDock,#nuiKnob,#nuiHome,#nuiBack{font-family:Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:var(--n-ink);-webkit-tap-highlight-color:transparent}
#nuiTop button,#nuiDock button,#nuiKnob button,#nuiHome button,#nuiBack{font:inherit;cursor:pointer}
#nuiTop{position:fixed;z-index:30;left:0;right:0;top:0;padding:26px 36px 50px;display:flex;justify-content:space-between;align-items:flex-start;gap:18px;background:linear-gradient(to bottom,rgba(11,12,15,.8),rgba(11,12,15,0));pointer-events:none}
#nuiTop>*{pointer-events:auto}
.nt-name{display:flex;align-items:baseline;gap:18px;min-width:0;flex:1}.nt-name p{flex:none}
.nt-name h1{margin:0;font:italic 700 clamp(26px,2.6vw,40px)/1 'SL Race','Chakra Petch',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 2px 14px rgba(0,0,0,.6)}
.nt-name p{margin:0;font-size:17px;font-weight:600;color:#d5d9e0;white-space:nowrap}
.nt-btns{display:flex;gap:8px;flex-wrap:nowrap;justify-content:flex-end;flex:none}
.nt-btns button{height:46px;padding:0 15px;border:0;border-radius:16px;background:rgba(21,23,28,.88);color:var(--n-ink);font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px}
.nt-btns button:hover{background:#262a33}
.nt-btns button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--n-acc)}
.nt-btns .nt-drive{background:var(--n-ink);color:#0b0c0f;font-weight:700;padding:0 28px}
.nt-btns .nt-drive:hover{background:#fff}
html.nui-pc .nt-menu svg{display:none}
html.nui:not([data-nui-mode=car]):not([data-nui-mode=sub]) #nuiDock,html.nui[data-nui-mode=drive] #nuiKnob{display:none}
html.nui-pc[data-nui-mode=room] #nuiKnob,html.nui-pc[data-nui-mode=place] #nuiKnob{transform:scale(.72);transform-origin:100% 100%;bottom:20px}
html.nui-pc[data-nui-mode=room] #views,html.nui-pc[data-nui-mode=place] #views{right:240px!important}
html.nui[data-nui-mode=drive] #nuiTop{display:none}
#nuiBack{display:none;position:fixed;z-index:31;left:max(14px,env(safe-area-inset-left));top:max(14px,env(safe-area-inset-top));height:46px;padding:0 16px 0 10px;border:0;border-radius:16px;background:rgba(21,23,28,.9);color:var(--n-ink);font-size:15px;font-weight:600;align-items:center;gap:4px}
html.nui:not([data-nui-mode=car]):not([data-nui-mode=sub]) #nuiBack{display:inline-flex}
html.nui-pc:not([data-nui-mode=car]):not([data-nui-mode=sub]):not([data-nui-mode=drive]) #nuiBack{top:88px;left:36px}html.nui-phone:not([data-nui-mode=car]):not([data-nui-mode=sub]):not([data-nui-mode=drive]) #nuiBack{top:calc(max(18px,env(safe-area-inset-top)) + 58px);left:18px}
html.nui[data-nui-mode=drive] #nuiBack{display:none!important}
/* knob */
#nuiKnob{position:fixed;z-index:32;width:250px;height:250px}
#nuiKnob svg{position:absolute;inset:0;width:100%;height:100%}
#nuiKnob::before{content:'';position:absolute;inset:-14px;border-radius:50%;background:var(--n-pan)}
#nuiKnob .nk-hit{position:absolute;inset:0;border-radius:50%;cursor:grab;touch-action:none}
#nuiKnob .nk-hit:focus-visible{outline:3px solid var(--n-acc);outline-offset:4px}
.nk-db{position:absolute;left:0;right:0;top:31%;text-align:center;pointer-events:none}
.nk-db b{display:block;font:italic 700 40px/1 'SL Race','Chakra Petch',sans-serif;font-variant-numeric:tabular-nums}
.nk-db span{font-size:13px;font-weight:600;color:var(--n-mute)}
#nkPlay{position:absolute;left:50%;top:62%;width:50px;height:50px;margin-left:-25px;border:0;border-radius:50%;background:var(--n-acc);color:#14080a;display:grid;place-items:center;box-shadow:0 6px 20px rgba(255,74,38,.35)}
#nuiKnob.on #nkPlay{background:#f4f5f7}
/* dock */
#nuiDock{position:fixed;z-index:29;left:0;right:0;bottom:0;background:var(--n-pan);display:flex;flex-direction:column}
.nd-grab,.nd-done{display:none}
.nd-head{display:flex;align-items:center;gap:12px;padding:0 0 0 36px}
.nd-tabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0;padding:4px 0}
.nd-tabs::-webkit-scrollbar,.ng-row::-webkit-scrollbar{display:none}
.nd-tabs button{flex:none;height:42px;padding:0 14px;border:0;border-radius:22px;background:var(--n-well);color:var(--n-ink);font-size:15px;font-weight:600}
.nd-tabs button[aria-selected=true]{background:var(--n-ink);color:#0b0c0f}
.nd-all{flex:none;height:44px;padding:0 16px;border:0;border-radius:22px;background:transparent;color:var(--n-mute);font-size:14px;font-weight:600;display:inline-flex;align-items:center;gap:8px}
.nd-all:hover{color:var(--n-ink)}
html.nui-all .nd-all{color:var(--n-acc)}
.nd-body{display:flex;gap:30px;overflow-x:auto;overflow-y:hidden;padding:14px 36px 10px;flex:1;min-height:0;scrollbar-width:thin;scrollbar-color:#3a404c transparent}
.nd-none{color:var(--n-mute);margin:14px 0}
.ng{flex:none;display:flex;flex-direction:column;gap:12px;min-width:0}
.ng h3{margin:0;font-size:14px;font-weight:600;color:var(--n-mute);display:flex;align-items:center;gap:10px;white-space:nowrap}
.ng h3 small{font-weight:500;color:var(--n-dim)}
.ng h3 output{color:var(--n-ink)}
.ng-row{display:flex;gap:12px;align-items:flex-start;padding:4px;margin:-4px;scrollbar-width:none}
.ng-tiles .ng-row{max-width:min(38vw,700px);overflow-x:auto;scrollbar-width:none}
.ng-grid{display:grid!important;grid-auto-flow:column;grid-template-rows:repeat(1,auto)}html.nui-pc .ng-wide .ng-row{max-width:calc(100vw - 420px)}
.ng-tile{flex:none;width:112px;padding:0;border:0;background:none;color:var(--n-ink);text-align:left}
.ng-art{position:relative;display:grid;place-items:center;height:84px;border-radius:16px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06);transition:box-shadow .15s}
.ng-tile.txt .ng-art i{font:italic 700 24px/1 'SL Race','Chakra Petch',sans-serif;color:#fff;font-style:italic;max-width:92%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ng-tile[aria-pressed=true] .ng-art{box-shadow:0 0 0 3px var(--n-pan),0 0 0 5.5px var(--n-ink)}
.ng-tile:hover .ng-art{filter:brightness(1.12)}
.ng-n{display:block;margin-top:8px;font-size:14px;font-weight:600;line-height:1.2}
.ng-s{display:block;font-size:12px;color:var(--n-dim);margin-top:2px}
.ng-theme.locked .ng-art{filter:saturate(.5) brightness(.6)}
.ng-lock{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff}
.ng-extra{height:30px;padding:0 12px;border:0;border-radius:15px;background:var(--n-acc);color:#14080a;font-size:13px;font-weight:700}
.ng-dots .ng-row{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,42px);grid-auto-columns:42px;gap:11px}
.ng-dot{width:42px;height:42px;border:0;border-radius:50%;padding:0;position:relative;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
.ng-dot[aria-pressed=true]{box-shadow:0 0 0 3px var(--n-pan),0 0 0 5.5px var(--n-ink)}
.ng-pick{display:block;cursor:pointer;background:conic-gradient(#ff3b1f,#ffc21a,#19ff4e,#38b6ff,#9b5cff,#ff2fb0,#ff3b1f)}
.ng-pick[aria-pressed=true]{background:radial-gradient(circle,var(--pc) 0 44%,transparent 46%),conic-gradient(#ff3b1f,#ffc21a,#19ff4e,#38b6ff,#9b5cff,#ff2fb0,#ff3b1f)}
.ng-pick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;border:0;padding:0}
.ng-col{display:flex;flex-direction:column;gap:8px}
.ng-togs .ng-col{display:grid;grid-template-rows:repeat(3,auto);grid-auto-flow:column;gap:8px 10px}
.ng-tog{display:flex;align-items:center;gap:10px;min-height:40px;padding:0 16px 0 12px;border:0;border-radius:20px;background:var(--n-well);color:var(--n-ink);font-size:14px;font-weight:600;text-align:left;white-space:nowrap}
.ng-tog i{flex:none;width:34px;height:20px;border-radius:10px;background:#3a404c;position:relative;transition:background .15s}
.ng-tog i::after{content:'';position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .15s}
.ng-tog[aria-pressed=true] i{background:var(--n-acc)}
.ng-tog[aria-pressed=true] i::after{transform:translateX(14px)}
.ng-tog.plain{padding:0 18px}
.ng-range{width:240px}
.ng-songs{width:380px}.ng-list{display:flex;flex-direction:column;gap:6px;max-height:150px;overflow-y:auto;padding-right:6px;scrollbar-width:thin;scrollbar-color:#5b6270 transparent}
.ng-song{display:grid;grid-template-columns:30px 1fr;grid-template-rows:auto auto;column-gap:10px;align-items:center;text-align:left;padding:8px 12px 8px 8px;border:0;border-radius:14px;background:var(--n-well);color:var(--n-ink)}
.ng-song i{grid-row:1/3;width:30px;height:30px;border-radius:50%;background:var(--n-acc) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Cpath d='M11 8v14l11-7z' fill='%2314080a'/%3E%3C/svg%3E") center/100% no-repeat}
.ng-song[aria-pressed=true] i{background:#f4f5f7 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Crect x='9' y='8' width='4' height='14' fill='%230b0c0f'/%3E%3Crect x='17' y='8' width='4' height='14' fill='%230b0c0f'/%3E%3C/svg%3E") center/100% no-repeat}
.ng-song b{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ng-song span{font-size:12px;color:var(--n-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ng-song[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--n-acc)}
html.nui-phone .ng-songs{width:auto}html.nui-phone .ng-list{max-height:none;overflow:visible;padding:0 20px}
.ng-range input,.ng-hz input[type=range]{width:100%;accent-color:var(--n-acc)}
.ng-texts input,.ng-hzl input{height:42px;border:0;border-radius:12px;background:var(--n-well);color:var(--n-ink);font:600 16px Inter,sans-serif;padding:0 14px;width:220px;text-transform:uppercase}
.ng-hzl{display:flex;align-items:center;gap:8px}
.ng-hzl input{width:110px;text-align:center;font:italic 700 26px 'SL Race','Chakra Petch',sans-serif;text-transform:none}
.ng-hzl span{font-weight:600;color:var(--n-mute)}
.ng-hzl button{width:42px;height:42px;border:0;border-radius:50%;background:var(--n-well);color:var(--n-ink);font-size:22px;font-weight:700}
.ng-chips{flex-wrap:wrap;max-width:320px;gap:8px}
.ng-chip{height:34px;min-width:46px;padding:0 10px;border:0;border-radius:17px;background:var(--n-well);color:var(--n-ink);font-weight:600;font-size:14px}
.ng-chip[aria-pressed=true]{background:var(--n-ink);color:#0b0c0f}
#nuiLock{border:0;border-radius:24px;background:var(--n-pan);color:var(--n-ink);padding:26px;width:min(360px,92vw);font-family:Inter,system-ui,sans-serif}
#nuiLock::backdrop{background:rgba(0,0,0,.65)}
#nuiLock h2{margin:0 0 6px;font:italic 700 28px 'SL Race','Chakra Petch',sans-serif}
#nuiLock p{margin:0 0 16px;color:var(--n-mute)}
#nuiLock input{width:100%;box-sizing:border-box;height:50px;border:2px solid #2a2e37;border-radius:14px;background:var(--n-well);color:#fff;font-size:18px;padding:0 14px}
.nl-b{display:flex;gap:10px;margin-top:16px}.nl-b button{flex:1;height:50px;border:0;border-radius:16px;background:var(--n-well);color:var(--n-ink);font:600 16px Inter,sans-serif}.nl-b .pri{background:var(--n-acc);color:#14080a;font-weight:700}
/* ---------- PC ---------- */
html.nui-pc #view{bottom:var(--n-dock,236px)!important}
html.nui-pc[data-nui-mode=car] #view,html.nui-pc[data-nui-mode=sub] #view{bottom:262px!important}
html.nui-pc:not([data-nui-mode=car]):not([data-nui-mode=sub]) #view{bottom:0!important}
html.nui-pc #nuiDock{height:262px;padding-top:16px;box-sizing:border-box;padding-right:370px}html.nui-pc .nd-bw{margin-left:52px}html.nui-pc .nd-body{padding-left:0}html.nui-pc .nd-head{padding-left:52px}
html.nui-pc #nuiKnob{right:40px;bottom:26px}
html.nui-pc #views{top:auto!important;bottom:14px!important;right:330px!important;left:130px!important;justify-content:flex-start!important;flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}
html.nui-pc #recBtn,html.nui-pc #photoBtn{top:auto!important;bottom:14px!important}
html.nui-pc #panel{bottom:262px}
@media (max-width:1500px){html.nui-pc .nt-btns .pc[data-go=tRoom]{display:none}}@media (max-width:1300px){html.nui-pc .nt-btns .pc[data-act=friends],html.nui-pc .nt-btns .pc[data-act=look]{display:none}}
@media (max-width:980px){html.nui-pc .nt-btns .pc[data-go=tRoom],html.nui-pc .nt-btns .pc[data-go=tPlace]{display:none}html.nui-pc .nt-name p{display:none}}
/* ---------- phone ---------- */
html.nui-phone,html.nui-phone body{overscroll-behavior:none}
html.nui-phone #nuiTop{padding:max(18px,env(safe-area-inset-top)) 18px 40px}
html.nui-phone .nt-name{flex-direction:column;align-items:flex-start;gap:6px}
html.nui-phone .nt-name h1{font-size:30px;white-space:normal}
html.nui-phone .nt-name p{display:block!important;font-size:15px;font-weight:500;color:var(--n-mute)}
html.nui-phone .nt-btns .pc{display:none}
html.nui-phone .nt-menu{width:48px;padding:0;justify-content:center}
html.nui-phone #nuiHome{position:fixed;z-index:28;left:0;right:0;bottom:0;padding:120px 14px max(22px,env(safe-area-inset-bottom));background:linear-gradient(to top,var(--n-bg) 62%,rgba(11,12,15,0))}
html.nui-phone.nui-open #nuiHome,html.nui:not([data-nui-mode=car]):not([data-nui-mode=sub]) #nuiHome{display:none}
.nh-db{text-align:center;margin-bottom:10px}
.nh-db b{display:block;font:italic 700 68px/1 'SL Race','Chakra Petch',sans-serif;font-variant-numeric:tabular-nums}
.nh-db span{display:block;margin-top:4px;font-size:15px;font-weight:600;color:var(--n-mute)}
.nh-row{display:grid;grid-template-columns:76px minmax(0,1fr) 76px;align-items:center}
.nh-col{display:flex;flex-direction:column;gap:14px}
.nh-col button{height:84px;border:0;border-radius:22px;background:var(--n-well);color:var(--n-ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;font-size:14px;font-weight:600}
.nh-col .nh-drive{background:var(--n-ink);color:#0b0c0f;font-weight:700}
.nh-knob{justify-self:center;width:200px;height:200px;position:relative}
html.nui-phone #nuiKnob{position:absolute;inset:0;width:200px;height:200px}
html.nui-phone #nuiKnob::before{display:none}
html.nui-phone .nk-db{display:none}
html.nui-phone #nkPlay{left:50%;top:50%;width:80px;height:80px;margin:-40px 0 0 -40px}
#nkPlay{display:grid!important;place-items:center!important;padding:0!important;min-height:0!important}#nkPlay svg{display:block;position:static!important;margin:0!important}#nuiDock svg,#nuiTop svg,#nuiHome svg,#nuiBack svg{position:static!important}
html.nui-phone #nkPlay svg{width:30px;height:30px}
html.nui-phone #nuiDock{height:min(56vh,474px);border-radius:30px 30px 0 0;transform:translateY(105%);transition:transform .3s cubic-bezier(.2,.8,.2,1);padding-bottom:env(safe-area-inset-bottom)}
html.nui-phone.nui-open #nuiDock{transform:none}
html.nui-phone .nd-grab{display:block;width:44px;height:5px;border-radius:3px;background:#4a505d;margin:10px auto 10px;flex:none}
html.nui-phone .nd-head{padding:0 0 0 18px}
html.nui-phone .nd-all span{display:none}
html.nui-phone .nd-all{width:44px;padding:0;justify-content:center;margin-right:10px}
html.nui-phone .nd-body{flex-direction:column;gap:20px;overflow-x:hidden;overflow-y:auto;padding:16px 0 14px;flex:1;min-height:0}
html.nui-phone .ng h3{padding:0 20px;font:700 18px/1.2 'SL Race','Chakra Petch',sans-serif;font-style:normal;color:var(--n-ink)}
html.nui-phone .ng-row{overflow-x:auto;padding:6px 20px;margin:-4px 0;max-width:none}
html.nui-phone .ng-tiles .ng-row{max-width:none}
html.nui-phone .ng-tile{width:118px}
html.nui-phone .ng-dots .ng-row{display:flex;gap:12px;align-items:flex-start;padding:6px 20px;margin:-4px 0;scrollbar-width:none}html.nui-phone .ng-grid{grid-auto-flow:row!important;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible!important}html.nui-phone .ng-grid .ng-tile{width:auto}
html.nui-phone .ng-dot{flex:none;width:48px;height:48px}
html.nui-phone .ng-togs .ng-col,html.nui-phone .ng-col{display:flex;flex-direction:column;padding:0 20px}
html.nui-phone .ng-tog{min-height:48px;font-size:15px}
html.nui-phone .ng-range,html.nui-phone .ng-texts,html.nui-phone .ng-hz{width:auto;padding:0}
html.nui-phone .ng-range input,html.nui-phone .ng-texts input,html.nui-phone .ng-hzl{margin:0 20px;width:calc(100% - 40px);box-sizing:border-box}
html.nui-phone .ng-texts{gap:8px}
html.nui-phone .ng-chips{max-width:none;flex-wrap:nowrap}
html.nui-phone .nd-done{display:grid;place-items:center;flex:none;margin:6px 20px 14px;height:54px;border:0;border-radius:20px;background:var(--n-acc);color:#14080a;font-size:17px;font-weight:700}
html.nui-phone #panel{z-index:80;width:100vw!important}
html.nui-phone #views{top:auto!important;bottom:auto!important}
html.nui-phone #views,html.nui-phone #recBtn,html.nui-phone #photoBtn,html.nui-phone #phoneBtn{display:none!important}
html.nui-phone.nui-open #view{bottom:calc(min(56vh,474px) - 40px)!important}
html.nui-phone:not(.nui-open)[data-nui-mode=car] #view{bottom:0!important}
.nd-bw{position:relative;flex:1;min-height:0;display:flex}
.nd-bw .nd-body{flex:1;min-width:0}
.ng-sc{position:relative}
.ng-arr,.nd-arr{display:none;position:absolute;z-index:3;top:50%;transform:translateY(-50%);width:38px;height:38px;border:0;border-radius:50%;background:rgba(244,245,247,.94);color:#0b0c0f;font:700 24px/1 Inter,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.5);padding:0 0 3px}
.ng-sc .ng-arr{top:42px}
.ng-arr.l,.nd-arr.l{left:-8px}.ng-arr.r,.nd-arr.r{right:-8px}
.nd-arr.l{left:-46px}.nd-arr.r{right:-46px}
html.nui-pc .ng-sc.can-l .ng-arr.l,html.nui-pc .ng-sc.can-r .ng-arr.r,html.nui-pc #nuiDock.can-l .nd-arr.l,html.nui-pc #nuiDock.can-r .nd-arr.r{display:grid;place-items:center}
.ng-arr:hover,.nd-arr:hover{background:#fff}
#nuiDock.dragging,#nuiDock.dragging *{cursor:grabbing!important;user-select:none}
html.nui-pc .nd-body{scrollbar-width:auto;scrollbar-color:#5b6270 #1b1e25}
html.nui-pc .nd-body::-webkit-scrollbar{height:12px}html.nui-pc .nd-body::-webkit-scrollbar-track{background:#1b1e25;border-radius:6px}html.nui-pc .nd-body::-webkit-scrollbar-thumb{background:#5b6270;border-radius:6px;border:2px solid #1b1e25}html.nui-pc .nd-body::-webkit-scrollbar-thumb:hover{background:#8a909b}
html.nui-pc .ng-tiles .ng-row{scrollbar-width:thin;scrollbar-color:#5b6270 transparent;padding-bottom:10px}
html.nui-pc .ng-tiles .ng-row::-webkit-scrollbar{display:block;height:8px}html.nui-pc .ng-tiles .ng-row::-webkit-scrollbar-thumb{background:#4a505d;border-radius:4px}html.nui-pc .ng-tiles .ng-row::-webkit-scrollbar-thumb:hover{background:#8a909b}
html.nui-phone .ng-arr,html.nui-phone .nd-arr{display:none!important}
html.nui-phone .nd-bw{display:flex;flex-direction:column}
</style>`))}
})();
