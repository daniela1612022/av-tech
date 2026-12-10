// Fondo animado para las secciones oscuras: luces que se desplazan, cuadrícula
// en movimiento, un haz de luz y partículas doradas. Solo CSS (sin JavaScript),
// pensado para verse vivo también en pantallas de teléfono.

// Posiciones fijas (no aleatorias) para que el HTML del servidor y el del
// navegador coincidan.
const PARTICLES = [
  { x: 6, d: 11, delay: 0, s: 3 },
  { x: 14, d: 15, delay: 4, s: 2 },
  { x: 22, d: 9, delay: 7, s: 3 },
  { x: 31, d: 13, delay: 2, s: 2 },
  { x: 39, d: 17, delay: 9, s: 4 },
  { x: 47, d: 10, delay: 5, s: 2 },
  { x: 55, d: 14, delay: 1, s: 3 },
  { x: 63, d: 12, delay: 8, s: 2 },
  { x: 71, d: 16, delay: 3, s: 3 },
  { x: 78, d: 10, delay: 6, s: 2 },
  { x: 86, d: 13, delay: 10, s: 4 },
  { x: 93, d: 11, delay: 2.5, s: 2 },
  { x: 27, d: 19, delay: 12, s: 2 },
  { x: 68, d: 18, delay: 11, s: 2 },
];

export function DarkFx({
  grid = true,
  beam = true,
  particles = PARTICLES.length,
  className = "",
}: {
  grid?: boolean;
  beam?: boolean;
  particles?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={`fx ${className}`}>
      <span className="fx-blob fx-blob-1" />
      <span className="fx-blob fx-blob-2" />
      <span className="fx-blob fx-blob-3" />
      {grid && <span className="fx-grid" />}
      {beam && <span className="fx-beam" />}
      {particles > 0 && (
        <span className="fx-particles">
          {PARTICLES.slice(0, particles).map((p, i) => (
            <i
              key={i}
              style={
                {
                  left: `${p.x}%`,
                  "--d": `${p.d}s`,
                  "--delay": `-${p.delay}s`,
                  "--s": `${p.s}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      )}
    </div>
  );
}
