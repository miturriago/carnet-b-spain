import { describe, it, expect } from "vitest";
import { streak, settle, shields, pts, back, localNow, mensaje, GOAL } from "../src/racha.js";

const dias = (hasta, n, p = GOAL) => Object.fromEntries(Array.from({ length: n }, (_, i) => [back(hasta, i), p]));

describe("racha", () => {
  it("cuenta los días seguidos y no rompe por hoy si aún no has llegado a la meta", () => {
    const s = { dy: dias("2026-12-27", 5) };
    expect(streak(s, "2026-12-28")).toBe(5);
    s.dy["2026-12-28"] = GOAL;
    expect(streak(s, "2026-12-28")).toBe(6);
  });
  it("se corta si fallaste ayer y no tienes protector", () => {
    const s = { dy: dias("2026-12-26", 5) };
    expect(settle(s, "2026-12-28")).toBe(false);
    expect(streak(s, "2026-12-28")).toBe(0);
  });
  it("un protector cubre el día fallado", () => {
    const s = { dy: dias("2026-12-26", 7), se: ["2026-12-26"] };
    expect(shields(s)).toBe(1);
    expect(settle(s, "2026-12-28")).toBe(true);
    expect(s.su).toEqual(["2026-12-27"]);
    expect(streak(s, "2026-12-28")).toBe(7);
    expect(shields(s)).toBe(0);
  });
  it("lee los puntos del día", () => {
    expect(pts({ dy: { "2026-12-28": 4 } }, "2026-12-28")).toBe(4);
    expect(pts({}, "2026-12-28")).toBe(0);
  });
  it("calcula el día y la hora en la zona de la persona", () => {
    const t = new Date("2026-12-28T23:30:00Z");
    expect(localNow("Europe/Madrid", t)).toEqual({ day: "2026-12-29", hour: 0 });
    expect(localNow("America/Bogota", t)).toEqual({ day: "2026-12-28", hour: 18 });
  });
});

describe("mensaje del aviso", () => {
  it("avisa con los puntos que faltan si hay racha y no has llegado a la meta", () => {
    const m = mensaje({ dy: { ...dias("2026-12-27", 4), "2026-12-28": 3 } }, "2026-12-28");
    expect(m.title).toContain("racha de 4 días");
    expect(m.body).toContain("faltan 7 puntos");
  });
  it("no avisa si ya cumpliste la meta o no tienes racha", () => {
    expect(mensaje({ dy: { ...dias("2026-12-28", 3) } }, "2026-12-28")).toBeNull();
    expect(mensaje({ dy: {} }, "2026-12-28")).toBeNull();
  });
  it("cuenta el protector que salvaría ayer", () => {
    const m = mensaje({ dy: dias("2026-12-26", 7), se: ["2026-12-26"] }, "2026-12-28");
    expect(m.title).toContain("racha de 7 días");
  });
});
