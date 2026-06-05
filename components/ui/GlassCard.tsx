import { forwardRef } from "react";

type GlassCardProps = React.HTMLAttributes<HTMLDivElement> & {
  glow?: boolean;
};

/**
 * Frosted glass surface. Base is the shared `.glass` utility on a soft
 * rounded card; `glow` layers the aqua bloom. Any incoming className is
 * appended so callers can tune spacing, sizing, or hover transitions.
 */
export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  function GlassCard({ glow = false, className, children, ...rest }, ref) {
    const classes = [
      "glass rounded-2xl",
      glow ? "glow-aqua" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <div ref={ref} className={classes} {...rest}>
        {children}
      </div>
    );
  },
);
