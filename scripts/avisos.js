// Aviso de racha: lo ejecuta GitHub Actions cada hora (.github/workflows/avisos.yml).
// A cada persona con avisos activados (avisos/{uid}) le manda uno si en su zona horaria es la hora que eligió,
// aún no ha llegado a la meta de hoy, tiene racha y no se le ha avisado ya hoy.
// Necesita FIREBASE_SERVICE_ACCOUNT (el JSON de una cuenta de servicio del proyecto) en el entorno.
// AVISOS_PRUEBA=1 calcula a quién avisaría sin enviar nada. AVISOS_YA=1 ignora la hora elegida (para probar).
// AVISOS_FORZAR=1 manda un mensaje de prueba a todos los dispositivos activos, sin mirar la racha ni contar como aviso del día.
// El repo es público: el registro solo muestra recuentos, nunca uids, nombres ni tokens.
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { getMessaging } from "firebase-admin/messaging";
import { mensaje, localNow } from "../src/racha.js";

const SA = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!SA) { console.error("Falta FIREBASE_SERVICE_ACCOUNT"); process.exit(1); }
initializeApp({ credential: cert(JSON.parse(SA)) });
const db = getFirestore(), fcm = getMessaging();
const PRUEBA = process.env.AVISOS_PRUEBA === "1", YA = process.env.AVISOS_YA === "1", FORZAR = process.env.AVISOS_FORZAR === "1";
const TEST = { title: "✅ Prueba de avisos", body: "Si ves esto, los avisos de racha funcionan. Te avisaremos a tu hora cuando la racha esté en riesgo." };
const MUERTO = new Set(["messaging/registration-token-not-registered", "messaging/invalid-registration-token", "messaging/invalid-argument"]);

async function main() {
  const c = { activos: 0, hora: 0, enviados: 0, yaAvisados: 0, sinRiesgo: 0, tokensBorrados: 0, errores: 0 };
  const q = await db.collection("avisos").where("on", "==", true).get();
  for (const doc of q.docs) {
    c.activos++;
    const a = doc.data(), tz = a.tz || "Europe/Madrid";
    let ahora;
    try { ahora = localNow(tz); } catch { ahora = localNow("Europe/Madrid"); }
    if (!YA && ahora.hour !== (Number.isInteger(a.hora) ? a.hora : 20)) continue;
    c.hora++;
    if (!FORZAR && a.ult === ahora.day) { c.yaAvisados++; continue; }
    const pg = await db.doc(`progreso/${doc.id}`).get();
    let s = {};
    try { s = pg.exists ? JSON.parse(pg.data().data) || {} : {}; } catch { /* progreso ilegible: sin aviso */ }
    const m = FORZAR ? TEST : mensaje(s, ahora.day);
    if (!m) { c.sinRiesgo++; continue; }
    if (PRUEBA) { c.enviados++; continue; }
    const tokens = a.tokens || [], muertos = [];
    let ok = false;
    for (const token of tokens) {
      try {
        await fcm.send({ token, data: { ...m, url: "/#racha", tag: "racha" }, webpush: { headers: { Urgency: "high", TTL: "14400" } } });
        ok = true;
      } catch (e) {
        if (MUERTO.has(e.code)) muertos.push(token); else c.errores++;
      }
    }
    if (ok) c.enviados++;
    c.tokensBorrados += muertos.length;
    const left = tokens.filter(t => !muertos.includes(t));
    await doc.ref.update({ ...(FORZAR ? {} : { ult: ahora.day }), ...(muertos.length ? { tokens: left, on: left.length > 0 } : {}), upd: FieldValue.serverTimestamp() });
  }
  console.log((PRUEBA ? "[prueba, sin enviar] " : "") + Object.entries(c).map(([k, v]) => `${k}: ${v}`).join(" · "));
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error("Fallo:", e.message); process.exit(1); });
