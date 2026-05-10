export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-gold">{eyebrow}</p>
      <h2 className="font-serif text-4xl font-semibold text-pine dark:text-cream md:text-5xl">{title}</h2>
      <p className="mt-4 text-muted-foreground">{description}</p>
    </div>
  );
}
