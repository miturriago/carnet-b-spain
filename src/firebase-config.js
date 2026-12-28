// Configuración web de tu proyecto de Firebase.
// Cópiala de: Consola de Firebase > Configuración del proyecto > Tus apps > App web > SDK setup > Config.
// Estos valores no son secretos: la seguridad la ponen las reglas de firestore.rules.
// De momento apunta al proyecto de pruebas smartseals-prueba.
// Clave pública para los avisos (Web Push). Se saca de: Consola de Firebase > Configuración del proyecto >
// Cloud Messaging > Configuración web > Certificados de push web > Generar par de claves. Es pública, no es secreta.
export const vapidKey = "BBdjUA3XGwFZugN3TYc1iV8OgDoc2_wZ7axXaDiyD7vzzfFls1XqZgHBNYAgT-asrK5OGVTpX8vIlzCJxrIbHEQ";

export default {
  apiKey: "AIzaSyCufVcHCIYNUPUrgZzrzXlkrJ2nVMX-S_4",
  authDomain: "smartseals-prueba.firebaseapp.com",
  projectId: "smartseals-prueba",
  storageBucket: "smartseals-prueba.firebasestorage.app",
  messagingSenderId: "320122849906",
  appId: "1:320122849906:web:ddd57a233bf5be19c1d0eb",
  measurementId: "G-TNNC26DB97",
};
