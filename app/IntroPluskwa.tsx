"use client";

import { useLayoutEffect } from "react";

export default function IntroPluskwa() {
  useLayoutEffect(() => {
    // One instance per document, independent of React remounts.
    play();
  }, []);
  return null;
}

function play() {
 const demo = new URLSearchParams(location.search).get("intro") === "test";
 const reduced = matchMedia("(prefers-reduced-motion: reduce)");
 const mobile = matchMedia("(max-width: 767px)");
 const key = "zp-intro-v4";
 if (document.getElementById("zp-stage-4")) return;
 const badge = document.createElement('div');
 badge.style.cssText="position:fixed;bottom:22px;left:50%;transform:translateX(-50%);padding:9px 14px;border-radius:20px;background:#102942;color:white;font:14px/1.3 system-ui;z-index:2147483647;pointer-events:none;white-space:nowrap";
 function report(message:string){
   if(!demo)return;
   badge.textContent="V4 · "+message;
   document.body.appendChild(badge);
   window.setTimeout(()=>badge.remove(),12000);
 }
 if(reduced.matches){report("Włączone ograniczenie ruchu");return}
 if(document.hidden){report("Karta ukryta");return}
 if (!demo) {
   if (!mobile.matches || location.hash || scrollY > 2) return;
   if (location.pathname !== "/" && !/^[/]pluskwy[/][^/]+[/]?$/.test(location.pathname)) return;
   try { if (sessionStorage.getItem(key)) return; } catch { return; }
 }
const layer=document.createElement('div');
const stage=document.createElement("div");
stage.id="zp-stage-4";
stage.style.cssText="position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:none;background:transparent;overflow:hidden;z-index:2147483647";
const shadow=stage.attachShadow({mode:"open"});
shadow.appendChild(layer);
layer.setAttribute('aria-hidden','true');
layer.style.cssText='position:fixed;inset:0;z-index:2147483646;background:white;overflow:hidden;touch-action:manipulation;cursor:pointer;';
let legs='',feelers='';
for(const side of [-1,1]){
 for(let i=0;i<3;i++){
 const path=['M12 -22 L30 -37 36 -54 45 -63','M15 -15 L39 -19 53 -8 63 -6','M16 -7 L40 10 43 32 53 42'][i];
 legs+='<g transform="scale('+side+' 1)"><g class="limb"><path d="'+path+'" stroke="#61230f" stroke-width="3.5"/><path d="'+path+'" stroke="#dc833b" stroke-width="1.7" transform="translate(-.6 -.8)"/></g></g>';
 }
 feelers+='<g transform="scale('+side+' 1)"><path class="antenna" d="M5 -42 L12 -52 23 -56 32 -69" stroke="#743017" stroke-width="1.65"/></g>'
}
let shell='';
for(let i=0;i<7;i++){
 const y=-13+i*8.6,w=[23,27,29,29,26,22,16][i];
 shell+='<path d="M-'+w+' '+y+' q'+w+' 9 '+2*w+' 0 q-1 10 -'+w+' 13 q-'+(w-1)+' -3 -'+w+' -13" fill="url(#plate)" stroke="#481611" stroke-width=".8"/>';
}
layer.innerHTML='<div style="width:152px;height:152px;position:absolute;top:50%;left:50%;margin:-76px;will-change:transform"><svg style="width:100%;height:100%;display:block" viewBox="-90 -90 180 180" xmlns="http://www.w3.org/2000/svg"><defs>'+
'<linearGradient id="plate"><stop stop-color="#6e2916"/><stop offset=".09" stop-color="#dc7431"/><stop offset=".24" stop-color="#973214"/><stop offset=".58" stop-color="#471410"/><stop offset=".87" stop-color="#88260c"/><stop offset="1" stop-color="#e3873c"/></linearGradient>'+
'<radialGradient id="head" cx=".35" cy=".2" r=".8"><stop stop-color="#ffb354"/><stop offset=".38" stop-color="#ad4016"/><stop offset="1" stop-color="#42100b"/></radialGradient>'+
'<radialGradient id="shine"><stop stop-color="#fff5ce" stop-opacity=".58"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
'<g id="walk"><g id="live"><g fill="none" stroke-linecap="round" stroke-linejoin="round">'+legs+feelers+'</g>'+
'<ellipse cy="15" rx="29" ry="37" fill="#6c1d0d"/>'+shell+'<ellipse cx="-12" cy="8" rx="10" ry="26" fill="url(#shine)"/>'+
'<ellipse cy="-39" rx="10" ry="11" fill="url(#head)"/><circle cx="-10" cy="-39" r="3.4" fill="#250e08"/><circle cx="10" cy="-39" r="3.4" fill="#250e08"/>'+
'<path d="M-21 -20 Q-21 -39 -12 -36 Q0 -26 12 -36 Q21 -39 21 -20 Q0 -6 -21 -20" fill="url(#head)" stroke="#722309"/></g>'+
'<g id="mark" opacity="0" fill="#0c2d42"><ellipse cy="16" rx="29" ry="37"/><ellipse cy="-20" rx="22" ry="13"/><circle cy="-38" r="11"/><g stroke="#0c2d42" stroke-width="5" stroke-linecap="round" fill="none"><path d="M-6 -44l-9 -10m21 10 9 -10M-18 -16l-16 -7 -3 -11M18 -16l16 -7 3 -11M-22 0l-17 -3 -7 9M22 0l17 -3 7 9M-24 21l-14 8 -3 14M24 21l14 8 3 14"/></g><path d="M-31 6Q0 15 31 6M-31 21Q0 30 31 21M-26 35Q0 44 26 35M-24 -10Q0 0 24 -10" stroke="white" fill="none" stroke-width="3"/></g></g>'+
'<g stroke="#1857bd" fill="none" stroke-width="10" stroke-linecap="round"><circle id="ring" r="76" transform="rotate(-135)" stroke-dasharray="478" stroke-dashoffset="478"/><g id="slash" stroke-dasharray="154" stroke-dashoffset="154"><path d="M-54 -54L54 54" stroke="white" stroke-width="16"/><path d="M-54 -54L54 54"/></g></g></svg></div>';
const cover=document.createElement("div");cover.style.cssText="position:absolute;top:50%;left:50%;margin:-74px;width:148px;height:148px;border-radius:50%;background:white;z-index:0";layer.appendChild(cover);(layer.firstChild as HTMLElement).style.zIndex="1";

const box=layer.firstElementChild as HTMLElement;
const get=(id:string)=>layer.querySelector<SVGElement>('#'+id)!;
const limbs=layer.querySelectorAll('.limb'),ants=layer.querySelectorAll('.antenna');
const clamp=(x:number)=>Math.min(1,Math.max(0,x)), smooth=(x:number)=>clamp(x)**2*(3-2*clamp(x));
let target: number[] | undefined;
let frame=0,timeout=0,elapsed=0,previous:number|undefined;
let finished=false;
function end(reason:string){
 if(finished)return;
 finished=true;
 cancelAnimationFrame(frame);
 window.clearTimeout(timeout);
 stage.remove();
 window.removeEventListener('keydown',onKey);
 window.removeEventListener('pagehide',leave);
 document.removeEventListener('visibilitychange',visibility);
 report(reason+" · "+(elapsed/1000).toFixed(2)+" s");
}
function complete(reason:string){
 if(!demo) { try { sessionStorage.setItem(key,'1'); } catch { /* storage disabled */ } }
 end(reason);
}
function onKey(e:KeyboardEvent){if(e.key==="Escape"||e.key==="Tab")complete("Klawisz")}
function leave(){end("Opuszczenie strony")}
function visibility(){if(document.hidden) end("Karta ukryta")}
function draw(t:number){
 
 const p=clamp(t/1200),step=p*13*Math.PI,run=1-smooth((p-.8)*5),dist=(1-p)*(1-p*p);
 const move=smooth((t-1850)/610), morph=smooth((t-1470)/350);
 if(t>=1570&&!target){
 const logo=Array.from(document.querySelectorAll('[data-zp-logo],header a[href="/"] img,nav a[href="/"] img,a[href="/"] img,img[alt*="zeropluskiew" i],img[src*="logo" i]')).map(el=>el.getBoundingClientRect()).find(r=>r.width>20&&r.height>18&&r.height<115&&r.top>=0&&r.top<100&&r.left<innerWidth*.45);
 if(logo){const d=Math.min(logo.width,logo.height);target=[logo.left+d/2-innerWidth/2,logo.top+logo.height/2-innerHeight/2,d/137]}
 }
 const [tx,ty,scale]=target||[0,0,.7];
 const x=Math.sin(p*Math.PI*2)*16*(1-p)+Math.sin(step)*run*1.1;
 box.style.transform='translate3d('+(x+tx*move)+'px,'+((Math.max(0,innerHeight/2-82))*dist+ty*move)+'px,0) scale('+(1+(scale-1)*move)+')';
 get('walk').setAttribute('transform','rotate('+((Math.cos(p*6.28)*9+Math.sin(step)*2)*run)+')');
 limbs.forEach((g,i)=>g.setAttribute('transform','rotate('+(Math.sin(step+i*Math.PI)*21*run)+' 14 '+[-22,-15,-7][i%3]+')'));
 ants.forEach((a,i)=>a.setAttribute('transform','rotate('+(Math.sin(t/75+i*2)*11)+' 5 -42)'));
 get('live').style.opacity=String(1-morph);get('mark').style.opacity=String(morph);
 for(const [id,len,start,duration] of [['ring',478,1180,395],['slash',154,1560,225]] as const){
 const el=get(id);el.style.opacity=t>start?'1':'0';el.setAttribute('stroke-dashoffset',String(len*(1-smooth((t-start)/duration))));
 }
 layer.style.backgroundColor='rgba(255,255,255,'+(1-smooth((t-2150)/335))+')';
 if(target){const disk=cover;disk.style.opacity=String(1-smooth((t-2390)/95));disk.style.transform='translate('+target[0]+'px,'+target[1]+'px) scale('+target[2]+')'}
 box.style.opacity=String(1-smooth((t-2310)/175));
}

function tick(now:number){
 if(finished)return;
 if(!stage.isConnected){end("Usunięto warstwę");return}
 if(reduced.matches){end("Ograniczenie ruchu");return}
 if(previous!==undefined) elapsed+=Math.min(80,Math.max(0,now-previous));
 previous=now;
 if(elapsed>=3500){complete("Koniec");return}
 if(demo) badge.textContent="V4 · "+(elapsed/1000).toFixed(2)+" / 3,50 s";
 try {draw(elapsed/1.4)} catch {end("Błąd rysowania");return}
 frame=requestAnimationFrame(tick);
}
draw(0);
document.body.appendChild(stage);
if(typeof stage.showPopover==="function"){
 try {stage.setAttribute("popover","manual");stage.showPopover()}
 catch {stage.removeAttribute("popover")}
}
if(demo)shadow.appendChild(badge);
layer.addEventListener("click",()=>complete("Dotknięcie"));
window.addEventListener("keydown",onKey);
window.addEventListener("pagehide",leave);
document.addEventListener("visibilitychange",visibility);
timeout=window.setTimeout(()=>end("Limit czasu"),6500);
frame=requestAnimationFrame(tick);
}
