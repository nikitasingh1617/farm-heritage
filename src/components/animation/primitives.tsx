import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A row that scrolls itself sideways forever at a constant speed (CSS
 * `marquee-x` keyframe, defined in styles.css) and only ever pauses when
 * someone deliberately clicks/taps it or tabs to it and presses
 * Enter/Space — never on hover, since a pointer merely passing over it
 * shouldn't interrupt it. Click again (or press again) to resume.
 */
export function AutoScrollRow({
  children,
  duration = 38,
  className,
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const toggle = () => setPaused((p) => !p);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={paused}
      aria-label={paused ? "Resume automatic scrolling" : "Pause automatic scrolling"}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className={cn("w-max cursor-pointer select-none", className)}
      style={
        reduced
          ? undefined
          : {
              animation: `marquee-x ${duration}s linear infinite`,
              animationPlayState: paused ? "paused" : "running",
            }
      }
    >
      {children}
    </div>
  );
}

/** Word-by-word masked reveal — no plain opacity fades. */
export function RevealText({
  text,
  className,
  as: As = "h2",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  const MotionAs = motion[As];
  return (
    <MotionAs
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.08em" }}
        >
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, visible: { y: 0 } }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.045 }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionAs>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Image entering through a clip-path mask with a slow counter-scale. */
export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial={reduced ? false : { clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn("h-full w-full object-cover", imgClassName)}
        initial={reduced ? false : { scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.6, ease: EASE }}
      />
    </motion.div>
  );
}

/**
 * Image that slides in horizontally as the page scrolls vertically past it —
 * a wipe reveal plus a drift into place. Scrolling itself never leaves the
 * vertical axis; only the image content moves sideways, once, the first
 * time it enters the viewport.
 */
export function SlideImage({
  src,
  alt,
  className,
  imgClassName,
  direction = "left",
  distance = "10%",
  priority,
  hoverZoom = true,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  direction?: "left" | "right";
  distance?: string;
  priority?: boolean;
  /** Subtle zoom on hover/tap, driven by Motion (not CSS) so it survives
   *  the slide-in animation's own inline transform. */
  hoverZoom?: boolean;
}) {
  const reduced = useReducedMotion();
  const from = direction === "left" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";
  const driftFrom = direction === "left" ? `-${distance}` : distance;
  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial={reduced ? false : { clipPath: from }}
      whileInView={{ clipPath: "inset(0 0% 0 0%)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.05, ease: EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn("h-full w-full object-cover", imgClassName)}
        initial={reduced ? false : { scale: 1.14, x: driftFrom }}
        whileInView={{ scale: 1, x: "0%" }}
        whileHover={
          !reduced && hoverZoom
            ? { scale: 1.045, transition: { duration: 0.5, ease: EASE } }
            : undefined
        }
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: EASE }}
      />
    </motion.div>
  );
}

/** Fade/rise wrapper used alongside SlideImage for the text half of a row. */
export function SlideIn({
  children,
  direction = "left",
  className,
  delay = 0,
  distance = 40,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  className?: string;
  delay?: number;
  distance?: number;
}) {
  const reduced = useReducedMotion();
  const x = direction === "left" ? -distance : distance;
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxImage({
  src,
  alt,
  className,
  distance = 80,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  distance?: number;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={reduced ? {} : { y, scale: 1.18 }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function CountUp({
  value,
  suffix = "",
  plain = false,
  className,
}: {
  value: number;
  suffix?: string;
  plain?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px" });
  const reduced = useReducedMotion();
  const [n, setN] = useState(value);
  const [armed, setArmed] = useState(false);

  // Only animate from zero once we know the browser is running the effect;
  // this keeps the real number on screen during SSR and if the observer
  // never fires (e.g. element already scrolled past on mobile).
  useEffect(() => {
    if (reduced) return;
    setArmed(true);
    setN(0);
    const fallback = window.setTimeout(() => setN(value), 2500);
    return () => window.clearTimeout(fallback);
  }, [reduced, value]);

  useEffect(() => {
    if (!inView || reduced || !armed) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value, armed]);

  return (
    <span ref={ref} className={className}>
      {plain ? n : n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function MagneticButton({
  children,
  className,
  strength = 14,
  ...props
}: React.ComponentProps<typeof motion.span> & { strength?: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });
  const reduced = useReducedMotion();

  return (
    <motion.span
      {...props}
      style={reduced ? {} : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduced) return;
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * strength * 2);
        y.set(((e.clientY - r.top) / r.height - 0.5) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.span>
  );
}

export function ScrollProgressLine({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className={cn(
        "fixed inset-x-0 top-0 z-[60] h-px origin-left bg-forest/70",
        className,
      )}
    />
  );
}

export { EASE };
