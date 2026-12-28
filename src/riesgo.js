// Percepción del riesgo: vídeos animados propios (vista desde arriba)
// Cada escena dura d segundos; w es la ventana en la que marcar el peligro cuenta como «a tiempo».
export const VS=70,vseen=new Set(),PK=[-300,-220,-140,-60,20,100,180,260,340];// VS: velocidad a la que pasa el decorado (px/s)
export const brake=(t,tb,dur=1.5)=>{if(t<tb)return VS*t;const u=Math.min(t-tb,dur);return VS*tb+VS*u-VS/(2*dur)*u*u},cl=(a,b,x)=>Math.max(a,Math.min(b,x)),lin=(t,a,b,x0,x1)=>t<=a?x0:t>=b?x1:x0+(x1-x0)*(t-a)/(b-a);
export const SH={
car:(c,br,o)=>`<rect x="-17" y="-30" width="34" height="60" rx="9" fill="${c}" stroke="#0003"/><rect x="-13" y="-17" width="26" height="13" rx="3" fill="#bcd7ee"/><rect x="-13" y="13" width="26" height="8" rx="3" fill="#bcd7ee" opacity=".85"/>${br?'<rect x="-16" y="26" width="10" height="5" rx="2" fill="#ff2020"/><rect x="6" y="26" width="10" height="5" rx="2" fill="#ff2020"/><circle cx="-11" cy="33" r="9" fill="#ff2020" opacity=".35"/><circle cx="11" cy="33" r="9" fill="#ff2020" opacity=".35"/>':""}${o||""}`,
bus:c=>`<rect x="-21" y="-58" width="42" height="116" rx="7" fill="${c}" stroke="#0003"/><rect x="-16" y="-52" width="32" height="12" rx="3" fill="#bcd7ee"/>${[0,1,2,3,4].map(i=>`<rect x="-17" y="${-34+i*18}" width="34" height="9" rx="2" fill="#0002"/>`).join("")}`,
truck:c=>`<rect x="-20" y="-52" width="40" height="30" rx="6" fill="${c}"/><rect x="-15" y="-46" width="30" height="10" rx="2" fill="#bcd7ee"/><rect x="-21" y="-20" width="42" height="74" rx="3" fill="#e5e7eb" stroke="#9ca3af"/>`,
bike:()=>`<rect x="-2" y="-16" width="4" height="32" rx="2" fill="#111"/><rect x="-9" y="-8" width="18" height="3" rx="1.5" fill="#111"/><circle cx="0" cy="-2" r="7" fill="#16a34a"/><circle cx="0" cy="-5" r="4.5" fill="#f2c9a0"/>`,
ped:(c,ph)=>`<ellipse cx="0" cy="2" rx="10" ry="7" fill="${c||"#7c3aed"}"/><circle cx="0" cy="0" r="5.5" fill="#3b2a1a"/>${ph?'<rect x="-3" y="-12" width="6" height="8" rx="1.5" fill="#111"/><rect x="-2" y="-11" width="4" height="5" fill="#7dd3fc"/>':""}`,
kid:()=>`<ellipse cx="0" cy="1" rx="7" ry="5" fill="#ef4444"/><circle cx="0" cy="0" r="4" fill="#3b2a1a"/>`,
ball:()=>`<circle r="7" fill="#f97316" stroke="#fff" stroke-width="2"/>`};
export const put=(x,y,r,inner)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r||0})">${inner}</g>`;
export function road(t,o={}){const D=o.D!=null?o.D:VS*t,off=D%40;let g=`<rect width="360" height="400" fill="#9ca3af"/><rect x="40" width="280" height="400" fill="#4b5563"/><rect x="36" width="4" height="400" fill="#d1d5db"/><rect x="320" width="4" height="400" fill="#d1d5db"/>`;
if(o.side!=null){const y=o.side+D;g+=`<rect x="320" y="${y-38}" width="40" height="76" fill="#4b5563"/>`}
g+=o.solid?`<rect x="178" width="4" height="400" fill="#fff"/>`:`<line x1="180" y1="-40" x2="180" y2="440" stroke="#fff" stroke-width="4" stroke-dasharray="22 18" stroke-dashoffset="${-off}"/>`;
if(o.zebra!=null){const y=o.zebra+D;for(let x=50;x<320;x+=26)g+=`<rect x="${x}" y="${y-22}" width="14" height="44" fill="#f8fafc"/>`}
if(o.stop!=null){const y=o.stop+D;g+=`<rect x="330" y="${y-30}" width="22" height="60" rx="4" fill="#0ea5e9"/><text x="341" y="${y+5}" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">BUS</text>`}
return g}
export const me=(x=250,br)=>put(x,320,0,SH.car("#2563eb",br,'<text x="0" y="6" font-size="10" text-anchor="middle" fill="#fff" font-weight="800">TÚ</text>'));
export const parked=(D,skip=[],c=["#64748b","#a16207","#0f766e","#7c2d12","#334155","#9d174d","#4d7c0f","#1e3a8a","#78716c"])=>PK.map((y,i)=>skip.includes(i)?"":put(300,y+D,0,SH.car(c[i%c.length]))).join("");
export const VID={
pelota:{d:6,w:[2.6,3.9],f:t=>{const D=brake(t,3.1),gy=-100+D;return road(t,{D})+parked(D)+(t>2.6?put(lin(t,2.6,4.2,300,150),gy,0,SH.ball()):"")+(t>3.3?put(lin(t,3.3,4.4,312,272),gy,-90,SH.kid()):"")+me(250,t>3.1)}},
bus:{d:6,w:[2.9,4.3],f:t=>{const by=-160+VS*t;return road(t,{stop:-160})+put(298,by,0,SH.bus("#facc15"))+put(340,by+20,0,SH.ped("#0891b2"))+(t>3?put(lin(t,3,5,282,200),by-72,-90,SH.ped("#db2777")):"")+me(lin(t,3.4,4.4,250,235),t>3.6)}},
puerta:{d:6,w:[1.8,3.6],f:t=>{const D=VS*t,y=-150+D,open=lin(t,3.2,3.8,0,70);return road(t)+parked(D,[1])+put(300,y,0,SH.car("#b91c1c",t>1.8,'<circle cx="-7" cy="-2" r="5" fill="#3b2a1a"/>'))+(open?put(283,y-8,-open,'<rect x="-3" y="0" width="6" height="26" rx="2" fill="#b91c1c"/>'):"")+me(lin(t,2.6,3.6,250,232))}},
ciclista:{d:6,w:[1.4,2.9],f:t=>{const vy=-150+VS*t,by=40+30*t,bx=lin(t,2.4,3.4,292,232);return road(t)+put(298,vy,0,SH.truck("#f8fafc"))+put(bx,by,0,SH.bike())+me(250,t>2.8)}},
cruce:{d:6,w:[1.6,3.1],f:t=>{const D=brake(t,3.2,1.2),sy=-180+D;return road(t,{side:-180,D})+parked(D,[0,1,2,3])+put(lin(t,2.6,3.5,350,298),sy,-90,SH.car("#ea580c",false))+me(250,t>3.2)}},
peaton:{d:6,w:[1.3,2.9],f:t=>{const D=brake(t,2.9),zy=-90+D;return road(t,{zebra:-90,D})+put(lin(t,2.6,5.6,338,60),zy,-90,SH.ped("#7c3aed",true))+me(250,t>2.9)}},
frente:{d:6,w:[1.6,3],f:t=>{const ty=-170+(VS+40)*t,cx=t<2.1?110:t<3.9?lin(t,2.1,2.7,110,232):lin(t,3.9,4.6,232,110),cy=-300+(VS+70)*t;return road(t)+put(110,ty,180,SH.truck("#1e40af"))+put(cx,cy,180,SH.car("#dc2626"))+me(lin(t,2.5,3.3,250,288),t>2.5)}},
frenazo:{d:6,w:[1.9,3.2],f:t=>road(t)+put(250,-60,0,SH.car("#7c3aed",t>1.9))+put(250,70+cl(0,40,(t-2.4)*30),0,SH.car("#0f766e",t>2.4))+put(250,200+cl(0,50,(t-3.1)*45),0,SH.car("#a16207",t>3.1))+me(250,t>3.3)}};
export const vbox=k=>`<div class="vid${vseen.has(k)?" seen":""}" data-v="${k}"><svg viewBox="0 0 360 400" role="img" aria-label="Vídeo animado de una situación de tráfico vista desde arriba. Tu coche es el azul.">${VID[k].f(0)}</svg><div class="vc"><button data-vplay>${vseen.has(k)?"↻ Ver otra vez":"▶ Ver vídeo"}</button><button class="haz" data-haz disabled>⚠️ ¡Peligro!</button></div><p class="vr mut" aria-live="polite">${vseen.has(k)?"":"Pulsa «¡Peligro!» en cuanto veas el riesgo. Las respuestas salen al terminar el vídeo."}</p></div>`;
export function vplay(box){const k=box.dataset.v,S=VID[k],svg=box.querySelector("svg"),hz=box.querySelector("[data-haz]"),pl=box.querySelector("[data-vplay]"),r=box.querySelector(".vr");let t0=null,tap=null;
pl.disabled=true;hz.disabled=false;hz.textContent="⚠️ ¡Peligro!";r.textContent="";r.className="vr mut";
hz.onclick=()=>{if(tap===null&&t0!==null){tap=(performance.now()-t0)/1000;hz.disabled=true;hz.textContent="Marcado"}};
const step=now=>{if(!box.isConnected)return;if(t0===null)t0=now;const t=Math.min(S.d,(now-t0)/1000);svg.innerHTML=S.f(t);if(t<S.d)return requestAnimationFrame(step);
const[a,b]=S.w,ok=tap!==null&&tap>=a&&tap<=b;r.textContent=tap===null?"No marcaste el peligro.":tap<a?"Lo marcaste demasiado pronto: aún no había señales del riesgo.":ok?"¡Peligro detectado a tiempo!":"Lo viste tarde: había pistas antes.";r.className="vr "+(ok?"ok":"ko");
hz.disabled=true;pl.disabled=false;pl.textContent="↻ Ver otra vez";vseen.add(k);box.classList.add("seen")};requestAnimationFrame(step)}
