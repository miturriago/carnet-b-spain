// Señales de tráfico dibujadas en SVG
export const sv=(x,v="0 0 100 100")=>`<svg viewBox="${v}" role="img" aria-label="Señal">${x}</svg>`;
export const tri=x=>sv(`<path d="M50 8 95 88H5Z" fill="#fff" stroke="#d5121e" stroke-width="9" stroke-linejoin="round"/>${x}`);
export const red=x=>sv(`<circle cx="50" cy="50" r="43" fill="#fff" stroke="#d5121e" stroke-width="10"/>${x}`);
export const blu=x=>sv(`<circle cx="50" cy="50" r="47" fill="#0a4fa0" stroke="#fff" stroke-width="2"/>${x}`);
export const sq=x=>sv(`<rect x="5" y="5" width="90" height="90" rx="6" fill="#0a4fa0" stroke="#fff" stroke-width="2"/>${x}`);
export const tx=(t,c="#111",y=62,s=36)=>`<text x="50" y="${y}" text-anchor="middle" font-family="Overpass,Arial" font-weight="800" font-size="${s}" fill="${c}">${t}</text>`;
export const ped=(x,y,c="#111",k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"><circle cy="-16" r="3" fill="${c}"/><path d="M0-8V6L-8 20M0 6 8 20M-9 2 0-6 9 1"/></g>`;
export const bike=(c,y=0)=>`<g transform="translate(0 ${y})" fill="none" stroke="${c}" stroke-width="4"><circle cx="34" cy="60" r="11"/><circle cx="66" cy="60" r="11"/><path d="M34 60 44 42H60L66 60M44 42 52 60H34M52 60 60 42M58 37H66M40 38H48"/></g>`;
export const carF=(x,c)=>`<path d="M${x} 58V48l4-10h14l4 10v10z" fill="${c}"/>`;
export const ar=(d,c="#fff")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
export const ring=c=>`<g fill="none" stroke="${c}" stroke-width="6"><path d="M66 38A20 20 0 0 0 36 38M30 50A20 20 0 0 0 46 69M58 68A20 20 0 0 0 70 50"/></g><g fill="${c}"><path d="M42 28 30 46l-3-14zM40 78 38 60l16 9zM78 56 62 48l14-10z"/></g>`;
export const S={
ceda:["Ceda el paso","Cedes a los que circulan por la vía a la que te acercas. Solo te detienes si hace falta.",sv(`<path d="M50 92 5 12H95Z" fill="#fff" stroke="#d5121e" stroke-width="10" stroke-linejoin="round"/>`)],
stop:["Stop","Detención total ante la línea, aunque no venga nadie, y después cedes.",sv(`<path d="M30 4H70L96 30V70L70 96H30L4 70V30Z" fill="#d5121e" stroke="#fff" stroke-width="3"/>${tx("STOP","#fff",60,28)}`)],
prio:["Calzada con prioridad","Tienes prioridad en las intersecciones de esta calzada.",sv(`<path d="M50 4 96 50 50 96 4 50Z" fill="#fff" stroke="#222" stroke-width="2"/><path d="M50 20 80 50 50 80 20 50Z" fill="#ffc400"/>`)],
cedee:["Prioridad en sentido contrario","No entras en el tramo estrecho si obligas a parar al que viene de frente.",red(ar("M38 72V32M29 42 38 30 47 42","#d5121e")+ar("M63 28V68M54 58 63 70 72 58","#111"))],
prioe:["Prioridad respecto al sentido contrario","En el estrechamiento pasas tú primero.",sq(ar("M62 76V28M52 40 62 26 72 40")+ar("M36 26V72M27 60 36 74 45 60","#ff5a62"))],
circ:["Circulación prohibida","Nadie puede circular, en ninguno de los dos sentidos.",red("")],
entr:["Entrada prohibida","No puedes entrar por aquí. En el otro sentido sí se puede salir.",sv(`<circle cx="50" cy="50" r="46" fill="#d5121e"/><path d="M20 41H80V59H20Z" fill="#fff"/>`)],
v50:["Velocidad máxima 50","No pases de 50 km/h desde la señal.",red(tx("50"))],
adel:["Adelantamiento prohibido","No adelantes a vehículos de motor. Se admite rebasar motos de dos ruedas si no invades la zona del sentido contrario.",red(carF(25,"#d5121e")+carF(53,"#111"))],
pp:["Parada y estacionamiento prohibidos","Ni parar ni estacionar, desde la señal hasta la siguiente intersección, en ese lado.",sv(`<circle cx="50" cy="50" r="42" fill="#0a4fa0" stroke="#d5121e" stroke-width="10"/><path d="M22 22 78 78M78 22 22 78" stroke="#d5121e" stroke-width="9"/>`)],
est:["Estacionamiento prohibido","Puedes parar, pero no estacionar.",sv(`<circle cx="50" cy="50" r="42" fill="#0a4fa0" stroke="#d5121e" stroke-width="10"/><path d="M22 22 78 78" stroke="#d5121e" stroke-width="9"/>`)],
giro:["Giro a la derecha prohibido","No gires a la derecha en la próxima intersección.",red(ar("M36 74V50H64M54 38 66 50 54 62","#111")+`<path d="M22 22 78 78" stroke="#d5121e" stroke-width="8"/>`)],
oblig:["Sentido obligatorio","Sigue la dirección de la flecha.",blu(ar("M50 78V26M34 42 50 24 66 42"))],
rot:["Intersección de sentido giratorio obligatorio","Rotonda: se rodea por la derecha del centro.",blu(ring("#fff"))],
vmin:["Velocidad mínima 60","Debes ir al menos a 60 km/h, si es seguro.",blu(tx("60","#fff"))],
bici:["Vía reservada para ciclos","Ahí no puedes circular con el coche.",blu(bike("#fff"))],
fin:["Fin de prohibiciones","Acaban las prohibiciones específicas señalizadas para vehículos en marcha.",sv(`<circle cx="50" cy="50" r="46" fill="#fff" stroke="#222" stroke-width="2"/><path d="M26 82 82 26M18 74 74 18M22 78 78 22" stroke="#222" stroke-width="2.5"/>`)],
pint:["Intersección con prioridad","Peligro: cruce próximo en el que tienes prioridad.",tri(`<path d="M50 34V80M34 62H66" stroke="#111" stroke-width="6"/><path d="M50 28 40 44H60Z"/>`)],
prot:["Intersección con circulación giratoria","Peligro: te acercas a una rotonda.",tri(`<g transform="translate(10 21) scale(.8)">${ring("#111")}</g>`)],
curv:["Curva peligrosa hacia la derecha","Modera antes de entrar en la curva.",tri(ar("M42 80V62Q42 50 60 46M52 38 62 46 54 56","#111"))],
estr:["Estrechamiento de calzada","La calzada se estrecha más adelante.",tri(`<path d="M34 80V66L43 54V40M66 80V66L57 54V40" fill="none" stroke="#111" stroke-width="6"/>`)],
obra:["Obras","Con fondo amarillo es provisional y prevalece sobre la señal habitual.",sv(`<path d="M50 8 95 88H5Z" fill="#ffc400" stroke="#d5121e" stroke-width="9" stroke-linejoin="round"/><path d="M58 80q10-20 20 0z"/>${ped(44,60,"#111",.9)}<path d="M50 54 64 74" stroke="#111" stroke-width="4"/>`)],
pped:["Peligro: paso para peatones","Se aproxima un paso para peatones.",tri(ped(50,60,"#111",.95)+`<path d="M28 82H38M45 82H55M62 82H72" stroke="#111" stroke-width="3"/>`)],
pnin:["Niños","Zona frecuentada por niños, como un colegio.",tri(ped(41,62,"#111",.75)+ped(60,62,"#111",.75))],
pbic:["Ciclistas","Paso o zona frecuentada por ciclistas.",tri(`<g transform="translate(13 20) scale(.74)">${bike("#111")}</g>`)],
desl:["Pavimento deslizante","Puede resbalar por hielo, agua o gravilla.",tri(`<path d="M38 52h24v-6l-4-9H42l-4 9z"/><path d="M42 58q-10 8 0 14t-4 10M58 58q-10 8 0 14t-4 10" stroke="#111" stroke-width="4" fill="none"/>`)],
s13:["Situación de un paso para peatones","Indica dónde está el paso. Los peatones tienen prioridad.",sq(`<path d="M50 14 84 78H16Z" fill="#fff"/>${ped(50,56,"#111",.85)}`)],
aut:["Autopista","Empieza la autopista y se aplican sus normas.",sq(`<path d="M30 88 44 14h4l-6 74zM70 88 56 14h-4l6 74z" fill="#fff"/><path d="M20 42H80v8H20z" fill="#fff"/>`)],
resi:["Calle residencial","Máximo 20 km/h y prioridad de los peatones.",sq(`<path d="M52 82V48L70 32 88 48V82Z" fill="#fff"/>${ped(32,52,"#fff",1)}`)],
z30:["Zona a 30","Máximo 30 km/h y prioridad de los peatones.",sq(`<circle cx="50" cy="42" r="26" fill="#fff" stroke="#d5121e" stroke-width="7"/>${tx("30","#111",51,25)}${tx("ZONA","#fff",88,16)}`)]
};
