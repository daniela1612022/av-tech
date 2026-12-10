import { CheckIcon, ShieldIcon } from "./Icons";
import { HeroChart } from "./HeroChart";

// Composición ilustrativa del banner: un tablero financiero que representa el
// trabajo de la firma (cifras en orden, cumplimiento y crecimiento). No muestra
// cifras de clientes reales: solo etiquetas cualitativas.
export function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto w-full max-w-[30rem]" aria-hidden>
      {/* Tarjeta principal */}
      <div className="hv-card glow-border relative rounded-3xl bg-navy-light p-4 shadow-2xl shadow-black/40 ring-1 ring-white/15 backdrop-blur-xl sm:p-6 sm:pt-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Diagnóstico Flash
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Salud financiera de su empresa</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[0.65rem] font-semibold text-emerald-300 ring-1 ring-emerald-300/30">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> En curso
          </span>
        </div>

        <HeroChart />

        {/* Indicadores */}
        <div className="mt-5 hidden grid-cols-3 gap-2 sm:grid">
          {[
            { label: "Contabilidad", value: "Saneada", w: "92%" },
            { label: "Procesos", value: "Eficientes", w: "78%" },
            { label: "Caja", value: "Proyectada", w: "85%" },
          ].map((k, i) => (
            <div key={k.label} className="rounded-xl bg-white/[0.05] p-2.5 ring-1 ring-white/10">
              <p className="text-[0.6rem] uppercase tracking-wider text-white/50">{k.label}</p>
              <p className="mt-0.5 truncate text-xs font-semibold text-white">{k.value}</p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="hv-bar h-full rounded-full bg-gradient-to-r from-brass to-brass-soft"
                  style={{ width: k.w, animationDelay: `${0.9 + i * 0.15}s` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insignias flotantes */}
      <div className="hv-float-a absolute -left-1 -top-6 hidden sm:flex items-center gap-2 rounded-2xl bg-white px-3 py-2 sm:-left-8 sm:-top-5 sm:gap-2.5 sm:px-3.5 sm:py-2.5 text-navy shadow-xl  shadow-black/30">
        <span className="grid size-8 place-items-center rounded-full bg-navy text-brass-soft">
          <ShieldIcon className="size-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[0.6rem] font-semibold uppercase tracking-wider text-navy/55">DIAN</p>
          <p className="text-xs font-bold">Obligaciones al día</p>
        </div>
      </div>
      <div className="hv-float-b absolute -bottom-6 -right-1 hidden sm:flex items-center gap-2 rounded-2xl bg-white px-3 py-2 sm:-right-8 sm:gap-2.5 sm:px-3.5 sm:py-2.5 text-navy shadow-xl  shadow-black/30">
        <span className="btn-gold grid size-8 place-items-center rounded-full">
          <CheckIcon className="size-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[0.6rem] font-semibold uppercase tracking-wider text-navy/55">Estados financieros</p>
          <p className="text-xs font-bold">Bajo NIIF</p>
        </div>
      </div>
    </div>
  );
}
