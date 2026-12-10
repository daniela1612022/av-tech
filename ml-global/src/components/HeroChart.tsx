"use client";

import { useEffect, useState } from "react";

// Gráfico del banner: la evolución de una empresa a lo largo de las fases reales
// del modelo de intervención. Cualitativo: no muestra cifras de clientes.
const W = 320;
const H = 140;

const milestones = [
  { x: 24, y: 108, tag: "Punto de partida", title: "Cifras dispersas", note: "Riesgo de sanciones y caja sin control" },
  { x: 112, y: 86, tag: "Fase 01 · 2 semanas", title: "Diagnóstico Flash", note: "Pérdidas cuantificadas y hoja de ruta" },
  { x: 208, y: 54, tag: "Fase 02 · Sprints", title: "Implementación", note: "Mejoras verificables en cada ciclo" },
  { x: 296, y: 22, tag: "Fase 03 · Autonomía", title: "Estabilización", note: "Tablero gerencial y procesos sólidos" },
];

// Línea suave (Catmull-Rom → Bézier) que pasa por cada hito.
const pts = [{ x: 0, y: 116 }, ...milestones, { x: W, y: 14 }];
function smooth(points: { x: number; y: number }[]) {
  let d = `M${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }
  return d;
}
const line = smooth(pts);
const area = `${line} L${W} ${H} L0 ${H} Z`;
const bars = Array.from({ length: 12 }, (_, i) => ({ x: 8 + i * 26.5, h: 14 + i * 6.2 + (i % 3) * 4 }));

export function HeroChart() {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);

  // Recorre los hitos solo, salvo que el usuario esté interactuando.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % milestones.length), 2800);
    return () => window.clearInterval(id);
  }, [paused]);

  const m = milestones[active];
  const left = (m.x / W) * 100;
  const top = (m.y / H) * 100;
  const alignRight = left > 60;
  const below = top < 45;

  return (
    <div className="mt-5" onMouseLeave={() => setPaused(false)}>
      <div className="relative h-44">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
          <defs>
            <linearGradient id="hc-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e2c992" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#e2c992" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hc-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b8914f" />
              <stop offset="100%" stopColor="#f1dba4" />
            </linearGradient>
          </defs>
          {[35, 70, 105].map((y) => (
            <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="white" strokeOpacity="0.07" />
          ))}
          {/* Barras de fondo: actividad que se ordena y crece */}
          {bars.map((b, i) => (
            <rect
              key={i}
              className="hc-bar"
              x={b.x}
              y={H - b.h}
              width="11"
              height={b.h}
              rx="2"
              fill="white"
              fillOpacity={milestones.findIndex((ms) => ms.x >= b.x) <= active ? 0.09 : 0.04}
              style={{ animationDelay: `${0.5 + i * 0.05}s` }}
            />
          ))}
          {/* Sin estructura */}
          <path
            className="hv-fade"
            d="M0 70 C 40 66, 70 80, 110 86 S 180 100, 220 104 S 290 112, 320 116"
            fill="none"
            stroke="white"
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
          <path className="hv-area" d={area} fill="url(#hc-area)" />
          <path className="hv-draw" pathLength={1} d={line} fill="none" stroke="url(#hc-line)" strokeWidth="3" strokeLinecap="round" />
          {/* Guía vertical del hito activo */}
          <line
            x1={m.x}
            x2={m.x}
            y1={m.y}
            y2={H}
            stroke="#e2c992"
            strokeOpacity="0.45"
            strokeDasharray="3 4"
            className="transition-all duration-500"
          />
        </svg>

        {/* Hitos */}
        {milestones.map((ms, i) => (
          <button
            key={ms.title}
            type="button"
            tabIndex={-1}
            aria-label={ms.title}
            onMouseEnter={() => {
              setActive(i);
              setPaused(true);
            }}
            onClick={() => {
              setActive(i);
              setPaused(true);
            }}
            className="hc-node group absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center"
            style={{ left: `${(ms.x / W) * 100}%`, top: `${(ms.y / H) * 100}%`, animationDelay: `${1.6 + i * 0.25}s` }}
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === active
                  ? "size-3.5 bg-brass-soft shadow-[0_0_0_6px_rgb(226_201_146/0.25)]"
                  : i < active
                    ? "size-2.5 bg-brass-soft/80 group-hover:size-3"
                    : "size-2.5 bg-navy ring-2 ring-brass-soft/60 group-hover:size-3"
              }`}
            />
          </button>
        ))}

        {/* Tarjeta del hito activo */}
        <div
          key={active}
          className="hc-tip pointer-events-none absolute z-10 w-44 rounded-xl bg-white/95 px-3 py-2 text-navy shadow-xl shadow-black/30"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            transform: `translate(${alignRight ? "calc(-100% + 14px)" : "-14px"}, ${below ? "16px" : "calc(-100% - 14px)"})`,
          }}
        >
          <p className="text-[0.58rem] font-semibold uppercase tracking-wider text-brass">{m.tag}</p>
          <p className="text-xs font-bold leading-tight">{m.title}</p>
          <p className="mt-0.5 text-[0.65rem] leading-snug text-navy/65">{m.note}</p>
        </div>
      </div>

      {/* Eje: fases */}
      <div className="mt-2 grid grid-cols-4 gap-1">
        {milestones.map((ms, i) => (
          <button
            key={ms.title}
            type="button"
            tabIndex={-1}
            onMouseEnter={() => {
              setActive(i);
              setPaused(true);
            }}
            onClick={() => {
              setActive(i);
              setPaused(true);
            }}
            className="text-left"
          >
            <span
              className={`block h-0.5 rounded-full transition-colors duration-300 ${
                i <= active ? "bg-brass-soft" : "bg-white/15"
              }`}
            />
            <span
              className={`mt-1.5 block truncate text-[0.62rem] font-medium transition-colors duration-300 ${
                i === active ? "text-white" : "text-white/45"
              }`}
            >
              {ms.title}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-4 text-[0.65rem] text-white/55">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded bg-brass-soft" /> Con ML Global
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded border-t border-dashed border-white/50" /> Sin estructura
        </span>
      </div>
    </div>
  );
}
