export function SectionHeading({
  kicker,
  title,
  intro,
  light = false,
}: {
  kicker: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-xs font-medium uppercase tracking-[0.24em] ${
          light ? "text-brass-soft" : "text-brass"
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`mt-4 font-serif text-3xl leading-tight text-balance md:text-[2.75rem] ${
          light ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-paper/75" : "text-ink-soft"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
