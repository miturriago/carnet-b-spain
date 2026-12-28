// Carga el temario desde src/datos y lo deja en el formato que usa la app.
// Para editar contenido, toca los archivos de src/datos: no hace falta tocar código.
import temas from "./datos/temas.json";
import preguntas from "./datos/preguntas.json";
import practico from "./datos/practico.json";

const paginas = import.meta.glob("./datos/clases/*.html", { query: "?raw", import: "default", eager: true });
const html = id => {
  const p = paginas[`./datos/clases/${id}.html`];
  if (p == null) throw new Error(`Falta la clase src/datos/clases/${id}.html`);
  return p;
};

// L: [id, título, html, consejo] en el orden del libro. TM: [título del tema, [ids de sus clases]].
export const L = temas.flatMap(t => t.clases.map(c => [c.id, c.titulo, html(c.id), c.consejo]));
export const TM = temas.map(t => [t.titulo, t.clases.map(c => c.id)]);

// Q: [tema, enunciado, [correcta, falsa, falsa], explicación, dibujo] con un id fijo que no cambia al reordenar.
export const Q = preguntas.map(p => Object.assign([p.tema, p.pregunta, p.opciones, p.explicacion, p.dibujo], { id: p.id }));
export const by = Object.fromEntries(Q.map(q => [q.id, q]));
export const T = Object.fromEntries([...L.map(l => [l[0], l[1]]), ["pra", "Situaciones del práctico"], ["rie", "Percepción del riesgo (vídeo)"]]);

export const CK = practico.revision, FA = practico.faltas, DG = practico.maniobras;
