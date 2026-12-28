import { describe, it, expect } from "vitest";
import { readdirSync } from "node:fs";
import { L, TM, Q, T } from "../src/contenido.js";
import preguntas from "../src/datos/preguntas.json";
import { S } from "../src/dibujos/senales.js";
import { M } from "../src/dibujos/escenas.js";
import { VID } from "../src/riesgo.js";

describe("temario", () => {
  it("tiene los 10 temas del libro, cada uno con clases", () => {
    expect(TM).toHaveLength(10);
    for (const [titulo, clases] of TM) {
      expect(titulo).toBeTruthy();
      expect(clases.length).toBeGreaterThan(0);
    }
  });
  it("cada clase aparece una sola vez y tiene título, contenido y consejo", () => {
    const ids = L.map(l => l[0]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const [id, titulo, html, consejo] of L) {
      expect(titulo, id).toBeTruthy();
      expect(consejo, id).toBeTruthy();
      expect(html, id).toMatch(/<h3>/);
    }
  });
  it("no sobra ningún archivo de clase sin tema", () => {
    const archivos = readdirSync(new URL("../src/datos/clases", import.meta.url)).map(f => f.replace(".html", ""));
    expect(archivos.sort()).toEqual(L.map(l => l[0]).sort());
  });
});

describe("preguntas", () => {
  it("cada id es único y no cambia de formato", () => {
    const ids = preguntas.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z]+-\d+$/);
  });
  it("cada pregunta pertenece a una clase o sección que existe", () => {
    for (const q of Q) expect(T[q[0]], q.id).toBeTruthy();
  });
  it("cada clase tiene al menos 5 preguntas", () => {
    for (const [id] of L) expect(Q.filter(q => q[0] === id).length, id).toBeGreaterThanOrEqual(5);
  });
  it("tienen enunciado, explicación y 3 opciones distintas", () => {
    for (const q of Q) {
      expect(q[1], q.id).toBeTruthy();
      expect(q[3], q.id).toBeTruthy();
      expect(q[2], q.id).toHaveLength(3);
      expect(new Set(q[2]).size, q.id).toBe(3);
      for (const o of q[2]) expect(o.trim(), q.id).toBeTruthy();
    }
  });
  it("los dibujos que usan existen", () => {
    for (const q of Q) {
      const d = q[4];
      if (!d) continue;
      if (d.startsWith("m:")) expect(M[d.slice(2)], q.id).toBeTruthy();
      else if (d.startsWith("v:")) expect(VID[d.slice(2)], q.id).toBeTruthy();
      else expect(S[d], q.id).toBeTruthy();
    }
  });
});
