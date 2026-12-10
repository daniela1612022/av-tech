export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden
        className={`grid size-10 place-items-center rounded-md font-serif text-lg tracking-tight ${
          light ? "bg-paper text-navy" : "bg-navy text-brass-soft"
        }`}
      >
        ML
      </span>
      <span className="leading-none">
        <span className={`block font-serif text-lg ${light ? "text-paper" : "text-ink"}`}>
          ML Global
        </span>
        <span
          className={`mt-1 block text-[0.65rem] uppercase tracking-[0.22em] ${
            light ? "text-brass-soft" : "text-brass"
          }`}
        >
          Consultores SAS
        </span>
      </span>
    </span>
  );
}
