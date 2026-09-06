import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/animation/primitives";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("container-edge", className)}>{children}</div>;
}

export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "label-micro inline-flex items-center gap-3 text-forest/70",
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-forest/40" />
      {children}
    </span>
  );
}

type CTAProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

const base =
  "group relative inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-500";

const variants = {
  solid: "bg-forest text-ivory hover:bg-leaf",
  outline:
    "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  ghost: "text-forest hover:text-leaf",
};

export function CTA({
  children,
  to,
  href,
  variant = "solid",
  className,
  ...rest
}: CTAProps) {
  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden
        className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );
  const cls = cn(base, variants[variant], className);

  if (to)
    return (
      <MagneticButton>
        <Link to={to} className={cls}>
          {inner}
        </Link>
      </MagneticButton>
    );
  if (href)
    return (
      <MagneticButton>
        <a href={href} className={cls}>
          {inner}
        </a>
      </MagneticButton>
    );
  return (
    <MagneticButton>
      <button className={cls} {...rest}>
        {inner}
      </button>
    </MagneticButton>
  );
}

export function Grain() {
  return (
    <div
      aria-hidden
      className="grain-overlay pointer-events-none fixed inset-0 z-30 mix-blend-multiply"
    />
  );
}
