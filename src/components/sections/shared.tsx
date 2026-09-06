import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AutoScrollRow,
  CountUp,
  ImageReveal,
  ParallaxImage,
  Reveal,
  RevealText,
} from "@/components/animation/primitives";
import { CTA, Container, SectionLabel } from "@/components/ui/site";
import { crops, markets, stats, images, type Market } from "@/data/company";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Page hero used across inner pages                                    */
/* ------------------------------------------------------------------ */
export function PageHero({
  label,
  title,
  intro,
  image,
  alt,
}: {
  label: string;
  title: string;
  intro: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-40">
      <Container>
        <SectionLabel>{label}</SectionLabel>
        <RevealText
          as="h1"
          text={title}
          className="display-hero mt-5 max-w-[16ch] text-forest md:mt-8"
        />
        <div className="mt-6 grid gap-8 md:mt-10 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:col-start-7" delay={0.15}>
            <p className="max-w-md text-[0.95rem] leading-relaxed text-ink/70 md:text-[0.98rem]">
              {intro}
            </p>
          </Reveal>
        </div>
      </Container>
      <div className="mt-8 md:mt-16">
        <ImageReveal
          src={image}
          alt={alt}
          priority
          className="aspect-4/3 w-full sm:aspect-16/9 md:aspect-21/9"
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Statistics strip                                                     */
/* ------------------------------------------------------------------ */
export function StatsStrip() {
  return (
    <Container className="grid grid-cols-2 gap-x-5 gap-y-8 border-t border-forest/12 py-10 md:grid-cols-4 md:gap-x-6 md:gap-y-12 md:py-16">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06}>
          <p className="font-display text-[clamp(2.1rem,7vw,4.4rem)] leading-none tracking-tight text-forest">
            <CountUp value={s.value} suffix={s.suffix} plain={s.plain ?? false} />
          </p>
          <p className="mt-2.5 max-w-[18ch] text-[0.75rem] leading-snug text-ink/60 md:mt-4 md:text-[0.78rem]">
            {s.label}
          </p>
        </Reveal>
      ))}
    </Container>
  );
}

/* ------------------------------------------------------------------ */
/* Crop slider — every crop, image + description, continuous auto-scroll */
/* ------------------------------------------------------------------ */
export function CropShowcase({
  label = "What the land gives",
  heading,
}: {
  label?: string;
  heading?: string;
}) {
  // The track is the crop list rendered twice back-to-back, drifting left
  // forever at a constant speed (CSS animation) and looping seamlessly the
  // instant it's scrolled exactly one copy's width (-50%). No buttons, no
  // click targets — purely a scrolling slider, paused only on hover so
  // someone can still read a card.
  const track = [...crops, ...crops];

  return (
    <section className="overflow-hidden bg-cream py-14 md:py-24">
      <Container>
        <div>
          <SectionLabel>{label}</SectionLabel>
          {heading ? (
            <RevealText text={heading} className="display-xl mt-4 max-w-[20ch] text-forest" />
          ) : null}
        </div>
      </Container>

      <div className="relative mt-10 md:mt-14">
        {/* Edge fades so cards drift in/out rather than clipping abruptly. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-cream to-transparent sm:w-16 md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-cream to-transparent sm:w-16 md:w-24" />

        <AutoScrollRow duration={42} className="flex gap-6 pl-5 md:gap-8 md:pl-10">
          {track.map((c, i) => (
            <article
              key={`${c.name}-${i}`}
              aria-hidden={i >= crops.length}
              className="flex w-[72vw] shrink-0 flex-col sm:w-[42vw] md:w-[28vw] lg:w-[22vw]"
            >
              <div className="aspect-4/3 w-full overflow-hidden bg-forest/5">
                <img
                  src={c.image}
                  alt={`${c.name} grown by Farm Heritage member farms`}
                  loading={i < 3 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl leading-none text-forest">{c.name}</h3>
                <span className="label-micro shrink-0 text-forest/40">
                  {String((i % crops.length) + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{c.note}</p>
              <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 border-t border-forest/12 pt-3">
                <div>
                  <dt className="label-micro text-ink/45">Area</dt>
                  <dd className="mt-1 font-display text-lg text-forest">{c.area}</dd>
                </div>
                <div>
                  <dt className="label-micro text-ink/45">Productivity</dt>
                  <dd className="mt-1 font-display text-lg text-forest">{c.productivity}</dd>
                </div>
              </dl>
            </article>
          ))}
        </AutoScrollRow>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pack house process — continuous auto-scrolling slider, one card per  */
/* step. Used on both the Home teaser and the full Pack House page.     */
/* ------------------------------------------------------------------ */
type Step = { n: string; title: string; body: string; image: string };

export function ProcessSlider({
  items,
  label,
  heading,
  ctaTo,
  ctaLabel,
}: {
  items: Step[];
  label: string;
  heading: string;
  /** Optional "see more" link shown next to the heading (Home teaser only). */
  ctaTo?: string;
  ctaLabel?: string;
}) {
  const track = [...items, ...items];

  return (
    <section className="overflow-hidden bg-cream py-14 md:py-24">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>{label}</SectionLabel>
            <RevealText text={heading} className="display-xl mt-4 max-w-[20ch] text-forest" />
          </div>
          {ctaTo ? <TextLink to={ctaTo}>{ctaLabel ?? "See more"}</TextLink> : null}
        </div>
      </Container>

      <div className="relative mt-10 md:mt-14">
        {/* Edge fades so cards drift in/out rather than clipping abruptly. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-cream to-transparent sm:w-16 md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-cream to-transparent sm:w-16 md:w-24" />

        <AutoScrollRow duration={34} className="flex gap-6 pl-5 md:gap-8 md:pl-10">
          {track.map((it, i) => (
            <article
              key={`${it.n}-${i}`}
              aria-hidden={i >= items.length}
              className="flex w-[72vw] shrink-0 flex-col sm:w-[42vw] md:w-[28vw] lg:w-[22vw]"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-forest/5">
                <img
                  src={it.image}
                  alt={`${it.title} — Farm Heritage pack house`}
                  loading={i < 3 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="label-micro absolute left-4 top-4 rounded-full bg-forest/85 px-2.5 py-1 text-[0.6rem] text-ivory backdrop-blur-sm">
                  {it.n} / {String(items.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl leading-tight text-forest">{it.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{it.body}</p>
            </article>
          ))}
        </AutoScrollRow>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Market linkage — interactive share chart + readable table            */
/* ------------------------------------------------------------------ */
const destinations = markets.filter((m) => !m.origin);
const maxShare = Math.max(...destinations.map((m) => m.share ?? 0));

export function MarketLinkage() {
  const [active, setActive] = useState<string>(destinations[0]!.city);
  const current = destinations.find((m) => m.city === active) ?? destinations[0]!;

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      {/* Chart */}
      <div className="md:col-span-7">
        <p className="label-micro text-ink/45">Indicative share of annual despatch volume</p>
        <ul className="mt-5 space-y-3">
          {destinations.map((m, i) => {
            const isActive = m.city === active;
            const pct = m.share ?? 0;
            return (
              <li key={m.city}>
                <button
                  type="button"
                  onClick={() => setActive(m.city)}
                  onMouseEnter={() => setActive(m.city)}
                  onFocus={() => setActive(m.city)}
                  className="block w-full text-left"
                  aria-pressed={isActive}
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span
                      className={cn(
                        "min-w-0 truncate font-display text-base transition-colors md:text-lg",
                        isActive ? "text-forest" : "text-forest/70",
                      )}
                    >
                      {m.city}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-ink/55">
                      {m.planned ? "Planned" : `${pct}%`}
                    </span>
                  </span>
                  <span className="mt-1.5 block h-2 w-full overflow-hidden rounded-full bg-forest/10">
                    <motion.span
                      className={cn(
                        "block h-full rounded-full",
                        m.planned ? "bg-forest/25" : isActive ? "bg-forest" : "bg-leaf/70",
                      )}
                      initial={{ width: 0 }}
                      whileInView={{
                        width: m.planned ? "12%" : `${(pct / maxShare) * 100}%`,
                      }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.9, delay: 0.08 * i, ease: EASE }}
                      style={m.planned ? { backgroundImage: "none" } : undefined}
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <motion.div
          key={current.city}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="mt-6 border border-forest/12 bg-card p-5"
        >
          <p className="font-display text-xl text-forest">{current.city}</p>
          <p className="mt-1 text-xs text-ink/55">{current.role}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">{current.detail}</p>
          <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-forest/12 pt-4 sm:grid-cols-3">
            <div>
              <dt className="label-micro text-ink/45">Distance</dt>
              <dd className="mt-1 text-sm text-forest">{current.distance ?? "—"}</dd>
            </div>
            <div>
              <dt className="label-micro text-ink/45">Transit</dt>
              <dd className="mt-1 text-sm text-forest">{current.transit ?? "—"}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="label-micro text-ink/45">Main crops</dt>
              <dd className="mt-1 text-sm text-forest">{current.crops ?? "—"}</dd>
            </div>
          </dl>
        </motion.div>
      </div>

      {/* Table → stacked cards on mobile */}
      <div className="md:col-span-5">
        <p className="label-micro text-ink/45">Where each consignment goes</p>
        <MarketTable rows={markets} active={active} onHover={setActive} />
        <p className="mt-5 text-xs leading-relaxed text-ink/55">
          Shares are indicative of a normal season and shift with the harvest calendar. Export to
          Europe and the Gulf is a capability in development, not a current despatch route.
        </p>
      </div>
    </div>
  );
}

function MarketTable({
  rows,
  active,
  onHover,
}: {
  rows: Market[];
  active: string;
  onHover: (c: string) => void;
}) {
  return (
    <div className="mt-4">
      {/* Mobile: stacked record cards */}
      <ul className="space-y-3 md:hidden">
        {rows.map((m) => (
          <li
            key={m.city}
            className={cn(
              "border p-4 transition-colors",
              m.city === active ? "border-forest/40 bg-card" : "border-forest/12",
            )}
          >
            <p className="font-display text-lg leading-tight text-forest">{m.city}</p>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink/50">Role</dt>
                <dd className="min-w-0 text-right text-ink/75">{m.role}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink/50">Share</dt>
                <dd className="text-right text-ink/75">
                  {m.origin ? "Origin" : m.planned ? "Planned" : `${m.share}%`}
                </dd>
              </div>
              {m.distance ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/50">Distance</dt>
                  <dd className="text-right text-ink/75">{m.distance}</dd>
                </div>
              ) : null}
            </dl>
          </li>
        ))}
      </ul>

      {/* Tablet & up: real table, contained scroll */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[22rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-y border-forest/12">
              <th className="label-micro py-3 pr-3 font-semibold text-ink/45">Destination</th>
              <th className="label-micro py-3 pr-3 font-semibold text-ink/45">Role</th>
              <th className="label-micro py-3 text-right font-semibold text-ink/45">Share</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr
                key={m.city}
                onMouseEnter={() => !m.origin && onHover(m.city)}
                className={cn(
                  "border-b border-forest/10 align-top transition-colors",
                  m.city === active && "bg-cream",
                )}
              >
                <td className="py-3 pr-3 font-display text-base text-forest">{m.city}</td>
                <td className="py-3 pr-3 text-xs leading-relaxed text-ink/60">{m.role}</td>
                <td className="py-3 text-right text-xs tabular-nums text-ink/70">
                  {m.origin ? "Origin" : m.planned ? "Planned" : `${m.share}%`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* Route map kept for the markets page */
/** Gentle flight-path curve between two points, bowed consistently to one side. */
function routeCurve(x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx * dx + dy * dy) || 1;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const px = -dy / dist;
  const py = dx / dist;
  const bow = dist * 0.16;
  const cx = mx + px * bow;
  const cy = my + py * bow;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export function MarketMap() {
  const [active, setActive] = useState<string | null>(null);
  const origin = markets[0]!;
  const current = markets.find((m) => m.city === active);

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-forest/12 bg-card sm:aspect-16/10">
        {/* soft depth behind the network */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_48%,var(--cream)_0%,transparent_62%)]"
        />

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {markets.slice(1).map((m, i) => {
            const isActive = active === m.city;
            const d = routeCurve(origin.x, origin.y, m.x, m.y);
            return (
              <g key={m.city}>
                <motion.path
                  d={d}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  stroke="currentColor"
                  strokeWidth={isActive ? 1.6 : 1}
                  strokeLinecap="round"
                  strokeDasharray={m.planned ? "3 3" : undefined}
                  className={cn(
                    "text-forest transition-all duration-500",
                    active && !isActive ? "opacity-[0.12]" : "opacity-60",
                  )}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.3, delay: 0.15 + i * 0.12, ease: EASE }}
                />
                {isActive && !m.planned ? (
                  <motion.path
                    d={d}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    stroke="var(--gold)"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeDasharray="0.5 5"
                    className="opacity-90"
                    animate={{ strokeDashoffset: [0, -11] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                  />
                ) : null}
              </g>
            );
          })}
        </svg>

        {/* Origin hub — pulsing to read as the source of every route */}
        <div
          style={{ left: `${origin.x}%`, top: `${origin.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <span className="absolute inset-0 -m-2.5 animate-ping rounded-full bg-forest/20 [animation-duration:2.4s]" />
          <span className="absolute inset-0 -m-1.5 rounded-full bg-forest/15" />
          <span className="relative block h-3 w-3 rounded-full bg-forest ring-4 ring-forest/20 sm:h-3.5 sm:w-3.5" />
          <span className="label-micro absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-forest px-2.5 py-1 text-[0.55rem] text-ivory shadow-sm">
            {origin.city}
          </span>
        </div>

        {markets.slice(1).map((m) => {
          const isActive = active === m.city;
          return (
            <button
              key={m.city}
              type="button"
              onMouseEnter={() => setActive(m.city)}
              onFocus={() => setActive(m.city)}
              onMouseLeave={() => setActive((cur) => (cur === m.city ? null : cur))}
              onBlur={() => setActive((cur) => (cur === m.city ? null : cur))}
              onClick={() => setActive((cur) => (cur === m.city ? null : m.city))}
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full p-3"
              aria-label={`${m.city} — ${m.role}`}
              aria-pressed={isActive}
            >
              <span
                className={cn(
                  "relative block rounded-full transition-all duration-500",
                  m.planned
                    ? "h-2.5 w-2.5 border border-forest/60 bg-ivory"
                    : "h-2.5 w-2.5 bg-leaf",
                  isActive && "scale-125 bg-forest ring-4 ring-forest/20",
                )}
              />
              <span
                className={cn(
                  "label-micro absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.55rem] shadow-sm transition-all duration-300",
                  isActive
                    ? "block bg-forest text-ivory opacity-100"
                    : "hidden bg-card/90 text-forest/70 opacity-80 backdrop-blur-sm sm:block",
                )}
              >
                {m.city}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <AnimatePresence mode="wait">
          {current ? (
            <motion.p
              key={current.city}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="text-sm leading-relaxed text-ink/70"
            >
              <span className="font-display text-forest">{current.city}</span>
              <span className="text-ink/45"> — {current.role}</span>
              {current.share ? (
                <span className="text-ink/55">
                  {" "}
                  · {current.share}% of annual despatch volume
                </span>
              ) : current.planned ? (
                <span className="text-ink/55"> · export capability in development</span>
              ) : null}
            </motion.p>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-sm text-ink/45"
            >
              Tap or hover a destination to see its role in the network.
            </motion.p>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-2 text-xs text-ink/55">
            <span className="h-2 w-2 rounded-full bg-forest" /> Origin
          </span>
          <span className="inline-flex items-center gap-2 text-xs text-ink/55">
            <span className="h-2 w-2 rounded-full bg-leaf" /> Active route
          </span>
          <span className="inline-flex items-center gap-2 text-xs text-ink/55">
            <span className="h-2 w-2 rounded-full border border-forest/60 bg-ivory" /> Planned
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Closing CTA                                                          */
/* ------------------------------------------------------------------ */
export function FinalCTA({
  title = "Let's build a better value chain.",
  body = "We work with buyers, processors, exporters and retail chains — and with growers around Pandharpur taluka who want to join the company.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ivory py-16 md:py-28">
      <ParallaxImage
        src={images.land}
        alt=""
        className="absolute inset-0 opacity-12"
        distance={60}
      />
      <Container className="relative">
        <SectionLabel>Get in touch</SectionLabel>
        <RevealText
          text={title}
          className="display-section mt-5 max-w-[14ch] text-forest md:mt-8"
        />
        <div className="mt-7 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-ink/70">{body}</p>
          <div className="flex flex-wrap gap-3">
            <CTA to="/contact">Talk to Farm Heritage</CTA>
            <CTA to="/produce" variant="outline">
              See what we grow
            </CTA>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function TextLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="label-micro inline-flex items-center gap-2 text-forest underline-offset-4 hover:underline"
    >
      {children} <span aria-hidden>→</span>
    </Link>
  );
}
