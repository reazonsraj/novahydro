import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  title?: string;
  kicker?: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * Standard page section: anchored, generously padded, and width-capped.
 * `scroll-margin-top` offsets the sticky navbar when jumping via anchors.
 * The optional kicker + gradient title share a centered header block.
 */
export function Section({ id, title, kicker, children, className }: SectionProps) {
  const classes = ["scroll-mt-24 py-24 sm:py-32", className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <section id={id} className={classes}>
      <div className="mx-auto w-full max-w-6xl px-6">
        {(kicker || title) && (
          <Reveal>
            <div className="mb-12 text-center sm:mb-16">
              {kicker && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-aqua/80">
                  {kicker}
                </p>
              )}
              {title && (
                <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
                  <span className="text-gradient">{title}</span>
                </h2>
              )}
            </div>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
