type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-emerald2-400">{eyebrow}</p>
      <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] text-ink">{title}</h2>
      {description && <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-soft">{description}</p>}
      <div
        className={`mt-6 h-px w-24 bg-gradient-to-r from-emerald2-500 to-transparent ${centered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </div>
  );
}
