// Conecta la app con Firebase: login con Google y progreso en Firestore, en progreso/{uid}.
// app.js escucha el evento "cloud"; si Firebase no está configurado o no carga, recibe null.
import config, { vapidKey } from "./firebase-config.js";

const SDK = "https://www.gstatic.com/firebasejs/13.5.1/";
const done = (api) => dispatchEvent(new CustomEvent("cloud", { detail: api }));

async function start() {
  if (!config.apiKey || config.apiKey.startsWith("PEGA")) return null;
  const [{ initializeApp }, A, F] = await Promise.all([
    import(/* @vite-ignore */ SDK + "firebase-app.js"),
    import(/* @vite-ignore */ SDK + "firebase-auth.js"),
    import(/* @vite-ignore */ SDK + "firebase-firestore.js"),
  ]);
  const app = initializeApp(config);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const provider = new A.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const ref = () => F.doc(db, "progreso", auth.currentUser.uid);
  const aref = () => F.doc(db, "avisos", auth.currentUser.uid), PUSH = "carnetB1push";
  let M = null;// el SDK de avisos solo se descarga si alguien los activa
  const messaging = async () => {
    if (M) return M;
    const X = await import(/* @vite-ignore */ SDK + "firebase-messaging.js");
    if (!(await X.isSupported())) throw new Error("Este navegador no admite avisos");
    return (M = { X, m: X.getMessaging(app) });
  };
  const parse = (s) => {
    try {
      return JSON.parse(s);
    } catch {
      return null;
    }
  };

  // Vuelve de un login por redirección (móviles que bloquean la ventana emergente)
  A.getRedirectResult(auth).catch(() => {});

  return {
    onUser: (cb) =>
      A.onAuthStateChanged(auth, (u) =>
        cb(u && { uid: u.uid, name: u.displayName, email: u.email, photo: u.photoURL })
      ),
    async signIn() {
      try {
        await A.signInWithPopup(auth, provider);
      } catch (e) {
        if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")
          return A.signInWithRedirect(auth, provider);
        if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") throw e;
      }
    },
    signOut: () => A.signOut(auth),
    // Avisa de cambios hechos desde otro dispositivo
    watch: (cb) =>
      F.onSnapshot(ref(), (s) => {
        if (!s.metadata.hasPendingWrites && s.exists()) cb(parse(s.data().data));
      }, () => {}),
    // ---------- Amigos ----------
    // perfiles/{uid}: lo que ven tus amigos. codigos/{codigo}: para encontrar a alguien por su código.
    async me() {
      const u = auth.currentUser, r = F.doc(db, "perfiles", u.uid), s = await F.getDoc(r);
      if (s.exists() && s.data().codigo) return { uid: u.uid, ...s.data() };
      const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      for (let i = 0; i < 5; i++) {
        const c = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => ABC[b % ABC.length]).join("");
        try {
          await F.setDoc(F.doc(db, "codigos", c), { uid: u.uid });
        } catch {
          continue; // ya existe, prueba otro
        }
        const d = { nombre: (u.displayName || "Sin nombre").slice(0, 60), foto: (u.photoURL || "").slice(0, 500), codigo: c, amigos: [], sem: "", sp: 0, total: 0, racha: 0, upd: F.serverTimestamp() };
        await F.setDoc(r, d, { merge: true });
        return { uid: u.uid, ...d };
      }
      throw new Error("No se pudo crear tu código");
    },
    publish: (x) =>
      F.setDoc(F.doc(db, "perfiles", auth.currentUser.uid), { ...x, nombre: (auth.currentUser.displayName || "Sin nombre").slice(0, 60), foto: (auth.currentUser.photoURL || "").slice(0, 500), upd: F.serverTimestamp() }, { merge: true }),
    async friends(ids) {
      const out = await Promise.all(ids.map((id) => F.getDoc(F.doc(db, "perfiles", id)).then((s) => (s.exists() ? { uid: id, ...s.data() } : null), () => null)));
      return out.filter(Boolean);
    },
    async add(code) {
      const me = auth.currentUser.uid, s = await F.getDoc(F.doc(db, "codigos", code.toUpperCase().replace(/[^A-Z0-9]/g, "")));
      if (!s.exists()) return "nocode";
      const id = s.data().uid;
      if (id === me) return "self";
      await F.updateDoc(F.doc(db, "perfiles", me), { amigos: F.arrayUnion(id), upd: F.serverTimestamp() });
      await F.updateDoc(F.doc(db, "perfiles", id), { amigos: F.arrayUnion(me) });
      return "ok";
    },
    async remove(id) {
      const me = auth.currentUser.uid;
      await F.updateDoc(F.doc(db, "perfiles", me), { amigos: F.arrayRemove(id), upd: F.serverTimestamp() });
      await F.updateDoc(F.doc(db, "perfiles", id), { amigos: F.arrayRemove(me) }).catch(() => {});
    },
    send: (to, m) =>
      F.addDoc(F.collection(db, "perfiles", to, "mensajes"), { de: auth.currentUser.uid, nombre: (auth.currentUser.displayName || "Alguien").slice(0, 60), m, t: F.serverTimestamp() }),
    inbox: (cb) =>
      F.onSnapshot(F.query(F.collection(db, "perfiles", auth.currentUser.uid, "mensajes"), F.orderBy("t", "desc"), F.limit(20)), (q) =>
        cb(q.docs.map((d) => ({ id: d.id, ...d.data(), t: d.data().t ? d.data().t.toMillis() : Date.now() }))), () => {}),
    unsend: (id) => F.deleteDoc(F.doc(db, "perfiles", auth.currentUser.uid, "mensajes", id)),
    // ---------- Avisos ----------
    // avisos/{uid}: los dispositivos (tokens) que quieren aviso, la hora y la zona horaria.
    // El aviso lo manda scripts/avisos.js desde GitHub Actions, cada hora, a quien tenga la racha en riesgo.
    pushConfigured: !!vapidKey,
    pushReady: () => import.meta.env.PROD && "Notification" in self && "serviceWorker" in navigator && "PushManager" in self,
    async pushGet() {
      const s = await F.getDoc(aref());
      return { ...(s.exists() ? s.data() : {}), mine: localStorage.getItem(PUSH) };
    },
    async pushOn(hora) {
      if ((await Notification.requestPermission()) !== "granted") return "denied";
      const { X, m } = await messaging();
      const token = await X.getToken(m, { vapidKey, serviceWorkerRegistration: await navigator.serviceWorker.ready });
      const s = await F.getDoc(aref()), old = s.exists() ? s.data().tokens || [] : [];
      const tokens = [token, ...old.filter((t) => t !== token)].slice(0, 5);
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Madrid";
      await F.setDoc(aref(), { tokens, hora, tz: tz.slice(0, 64), on: true, upd: F.serverTimestamp() }, { merge: true });
      localStorage.setItem(PUSH, token);
      return "ok";
    },
    async pushOff() {
      const mine = localStorage.getItem(PUSH), s = await F.getDoc(aref());
      const tokens = (s.exists() ? s.data().tokens || [] : []).filter((t) => t !== mine);
      await F.setDoc(aref(), { tokens, on: tokens.length > 0, upd: F.serverTimestamp() }, { merge: true });
      localStorage.removeItem(PUSH);
      try { const { X, m } = await messaging(); await X.deleteToken(m); } catch { /* ya no estaba */ }
    },
    pushHour: (hora) => F.setDoc(aref(), { hora, upd: F.serverTimestamp() }, { merge: true }),
    // Lee lo guardado, lo mezcla con lo local (fn) y lo escribe, todo en una transacción
    async save(fn) {
      const r = ref();
      let out;
      await F.runTransaction(db, async (t) => {
        const s = await t.get(r);
        out = fn(s.exists() ? parse(s.data().data) : null);
        t.set(r, { data: JSON.stringify(out), updatedAt: F.serverTimestamp() });
      });
      return out;
    },
  };
}

start().then(done, (e) => {
  console.error("Firebase:", e);
  done(null);
});
