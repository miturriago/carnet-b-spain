// Escenas vistas desde arriba para las preguntas
export const car=(x,y,r,c,l)=>`<g transform="translate(${x} ${y})"><g transform="rotate(${r})"><rect x="-11" y="-20" width="22" height="40" rx="6" fill="${c}"/><path d="M-8-9H8L6-1H-6ZM-6 12H6V16H-6Z" fill="#d8ecf7"/></g>${l?`<text x="0" y="5" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" stroke="#111" stroke-width="3" paint-order="stroke">${l}</text>`:""}</g>`;
export const you=(x,y,r=0)=>car(x,y,r,"#0a4fa0","Tú"),oth=(x,y,r,l="A")=>car(x,y,r,"#d5121e",l);
export const mv=d=>`<path d="${d}" fill="none" stroke="#ffc400" stroke-width="4" marker-end="url(#ah)"/>`;
export const sc=x=>`<svg viewBox="0 0 360 240" role="img" aria-label="Situación de tráfico vista desde arriba" style="font-family:Overpass,Arial"><defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#ffc400"/></marker></defs><rect width="360" height="240" fill="#8fb67f"/>${x}</svg>`;
export const D='stroke="#fff" stroke-width="2.5" stroke-dasharray="11 9"';
export const cross=x=>sc(`<path d="M150 0H210V90H360V150H210V240H150V150H0V90H150Z" fill="#555c66"/><path d="M180 0V84M180 156V240M0 120H144M216 120H360" ${D}/>${x}`);
export const round=x=>sc(`<path d="M150 0H210V240H150ZM0 90H360V150H0Z" fill="#555c66"/><circle cx="180" cy="120" r="84" fill="#555c66"/><circle cx="180" cy="120" r="34" fill="#6f9a5e" stroke="#fff" stroke-width="3"/><path d="M184 205H210" stroke="#fff" stroke-width="4" stroke-dasharray="6 4"/>${x}`);
export const hw=(n,x)=>{const w=54,a=180-n*w/2;return sc(`<rect x="${a-16}" width="${n*w+32}" height="240" fill="#555c66"/><path d="M${a} 0V240M${a+n*w} 0V240" stroke="#fff" stroke-width="3"/>${Array.from({length:n-1},(_,i)=>`<path d="M${a+(i+1)*w} 0V240" ${D}/>`).join("")}${x}`)};
export const two=x=>sc(`<rect x="120" width="120" height="240" fill="#555c66"/><path d="M124 0V240M236 0V240" stroke="#fff" stroke-width="2.5"/><path d="M180 0V240" ${D}/>${x}`);
export const pe=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse rx="11" ry="6" fill="#7a2bbf"/><circle r="5" fill="#ffd9b8" stroke="#111"/></g>`;
export const cy=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0-19V19" stroke="#111" stroke-width="4"/><ellipse rx="8" ry="5" fill="#ff8a00"/><circle r="4" fill="#fff" stroke="#111"/></g>`;
export const M={
der:cross(you(195,205)+oth(300,105,-90)+mv("M195 180V70")+mv("M276 105H110")),
izq:cross(you(195,205)+oth(165,35,180)+mv("M195 180V130Q195 105 120 105")+mv("M165 60V185")),
gpe:cross(you(195,205)+pe(232,118)+mv("M195 180V150Q196 137 222 137")),
rot:round(you(195,220)+oth(138,162,135)+mv("M150 174Q180 192 214 170")),
ce2:hw(2,oth(136,60,0,"")+oth(136,130,0,"")+oth(224,60,0,"")+you(224,140)+car(180,205,0,"#e8a200","112")),
ce3:hw(3,oth(108,60,0,"")+oth(108,140,0,"")+oth(190,50,0,"")+you(190,130)+oth(248,60,0,"")+oth(248,140,0,"")+car(144,205,0,"#e8a200","112")),
cic:two(you(210,200)+cy(222,95)+mv("M206 176Q160 140 160 90V50")),
ciu:two(you(210,190)+cy(210,80)+`<path d="M210 165V104" stroke="#ffc400" stroke-width="3" stroke-dasharray="4 4"/>`),
inc:sc(`<path d="M100 0H208V240H100ZM208 60 262 120V240H208Z" fill="#555c66"/><path d="M154 0V240M208 60V200" ${D}/><path d="M104 0V240" stroke="#fff" stroke-width="3"/>${you(235,190)}${oth(181,215,0)}${mv("M235 164V125Q230 95 184 60")}`),
stp:cross(`<path d="M182 160H210" stroke="#fff" stroke-width="7"/><rect x="70" y="155" width="72" height="80" fill="#a0694c"/><rect x="218" y="155" width="72" height="80" fill="#a0694c"/>`+you(195,190)),
ave:two(you(210,205)+oth(224,90,0,"")+`<path d="M224 58v10M210 62l6 8M238 62l-6 8" stroke="#ffc400" stroke-width="3"/>`+mv("M206 180Q168 150 168 90V45")),
bus:two(you(210,210)+`<rect x="226" y="40" width="26" height="86" rx="4" fill="#d5121e"/><text x="239" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">BUS</text>`+mv("M236 36Q212 24 210 6"))
};
