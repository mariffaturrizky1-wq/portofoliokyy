import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  headingId?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accentWord,
  description,
  headingId,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn('pt-2', className)}>
      <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-muted uppercase shadow-2xs tabular-nums">
        <span className="inline-block h-2 w-2 rounded-full bg-blueprint" />
        <span className="font-semibold text-blueprint">{index}</span>
        <span aria-hidden="true" className="text-border">
          /
        </span>
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="mt-4 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink"
      >
        {title}{' '}
        {accentWord ? (
          <span className="font-serif font-normal italic text-blueprint">
            {accentWord}
          </span>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </header>
  );
}
