export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display-title mt-3 text-3xl sm:text-4xl">{title}</h2>
      {intro ? (
        <p className="mt-4 text-[1.05rem] leading-7 text-[var(--muted)]">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
