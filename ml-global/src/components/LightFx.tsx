// Fondo decorativo sutil para las secciones claras: textura de puntos,
// luces que se desplazan lentamente y líneas finas tipo gráfico financiero.
export function LightFx({ variant = "a", lines = true }: { variant?: "a" | "b"; lines?: boolean }) {
  return (
    <div aria-hidden className={`lfx lfx-${variant}`}>
      <span className="lfx-dots" />
      <span className="lfx-blob lfx-blob-1" />
      <span className="lfx-blob lfx-blob-2" />
      {lines && (
        <svg className="lfx-lines" viewBox="0 0 600 300" preserveAspectRatio="none">
          <path pathLength={1} d="M0 240 C 80 230, 120 200, 180 205 S 280 150, 340 140 S 460 90, 600 40" />
          <path pathLength={1} d="M0 270 C 90 262, 150 245, 210 240 S 320 205, 390 190 S 500 150, 600 120" />
          <path pathLength={1} d="M0 210 C 70 205, 140 180, 200 170 S 300 120, 360 100 S 480 60, 600 10" />
        </svg>
      )}
    </div>
  );
}
