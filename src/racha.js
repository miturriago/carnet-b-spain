// Lógica de la racha, sin depender de la página: la usan la app y el aviso diario (scripts/avisos.js).
// s es el progreso guardado; los días son textos "AAAA-MM-DD" en la hora local de la persona.
// Un día cuenta si llegas a la meta: 1 punto por pregunta, 10 por clase leída. Cada 7 días seguidos ganas
// un protector (máximo 2) que cubre un día fallado.
export const GOAL = 10;
export const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const pdt = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d) };
export const back = (d, n = 1) => { const x = pdt(d); return ymd(new Date(x.getFullYear(), x.getMonth(), x.getDate() - n)) };
export const pts = (s, d) => (s.dy || {})[d] || 0;
export const met = (s, d) => pts(s, d) >= GOAL;
export const frz = (s, d) => (s.su || []).includes(d);
export const shields = s => {
  let v = 0;
  [...(s.se || []).map(d => [d, 0]), ...(s.su || []).map(d => [d, 1])]
    .sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1])
    .forEach(([, u]) => v = u ? Math.max(0, v - 1) : Math.min(2, v + 1));
  return v;
};
export const streak = (s, h) => {
  let n = 0, d = met(s, h) ? h : back(h);
  for (let i = 0; i < 2000 && (met(s, d) || frz(s, d)); i++, d = back(d)) if (met(s, d)) n++;
  return n;
};
// Gasta protectores en los días fallados desde la última racha y da uno nuevo cada 7 días. Devuelve si cambió algo.
export function settle(s, h) {
  let ch = false; const gap = []; let d = back(h), found = false;
  for (let i = 0; i < 30; i++, d = back(d)) { if (met(s, d) || frz(s, d)) { found = true; break } gap.push(d) }
  if (found && gap.length && gap.length <= shields(s)) { s.su = [...(s.su || []), ...gap].sort(); ch = true }
  const n = streak(s, h);
  if (met(s, h) && n && n % 7 === 0 && !(s.se || []).includes(h)) { s.se = [...(s.se || []), h].sort(); ch = true }
  return ch;
}
// Hoy (AAAA-MM-DD) y la hora (0-23) en una zona horaria, para el aviso del servidor
export function localNow(tz, now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(now).map(x => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) };
}

// Texto del aviso de racha para el día dado, o null si no hace falta avisar (meta cumplida o sin racha)
export function mensaje(s, dia) {
  const p = { ...s, su: [...(s.su || [])], se: [...(s.se || [])] };
  settle(p, dia); // como si abriera la app: un protector puede haber salvado ayer
  const falta = GOAL - pts(p, dia), n = streak(p, dia);
  if (falta <= 0 || n === 0) return null;
  const pro = shields(p);
  return {
    title: `🔥 Tu racha de ${n} ${n === 1 ? "día" : "días"} está en riesgo`,
    body: `Te ${falta === 1 ? "falta 1 punto" : `faltan ${falta} puntos`} para la meta de hoy.${pro ? ` Si no llegas, gastarás un protector (te ${pro === 1 ? "queda 1" : "quedan 2"}).` : " Unas preguntas y listo."}`,
  };
}
