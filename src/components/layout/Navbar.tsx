import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/company";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/ui/site";
import { Logo } from "@/components/ui/logo";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 40));
    return () => unsub();
  }, [scrollY]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Background layer only — kept off the <header> itself because a
          backdrop-filter on an ancestor creates a new containing block for
          `position: fixed` descendants. With it here, the mobile menu below
          (which is `fixed inset-0`) would only cover the true viewport while
          this was blur-free, i.e. only at the very top of the page. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 border-b transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled ? "border-forest/12 bg-ivory/80 backdrop-blur-xl" : "border-transparent",
        )}
      />

      <div className="container-edge flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3" aria-label="Farm Heritage home">
          <Logo
            className={cn(
              "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
              scrolled ? "h-12" : "h-16",
            )}
          />
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[0.95rem] font-semibold tracking-tight text-forest">
              Farm Heritage
            </span>
            <span className="label-micro block text-[0.55rem] text-ink/50">
              Producer Company Ltd
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className="group relative py-1 text-[0.78rem] font-medium tracking-wide text-ink/75 transition-colors hover:text-forest"
              >
                {l.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-forest transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    active ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <CTA to="/contact" variant="outline" className="px-6 py-3 text-[0.7rem]">
            Talk to Farm Heritage
          </CTA>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-forest/20 lg:hidden"
        >
          <span
            className={cn(
              "block h-px w-5 bg-forest transition-transform duration-500",
              open && "translate-y-[3.5px] rotate-45",
            )}
          />
          <span
            className={cn(
              "block h-px w-5 bg-forest transition-transform duration-500",
              open && "-translate-y-[3.5px] -rotate-45",
            )}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-forest px-6 pb-6 pt-20 lg:hidden"
          >
            <nav className="flex flex-1 flex-col justify-center gap-0.5" aria-label="Mobile">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-ivory/12 py-2 font-display text-xl leading-none text-ivory sm:text-2xl"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="shrink-0 space-y-1.5 pt-4 text-ivory/70">
              <p className="label-micro text-gold">Together we grow</p>
              <a href="tel:+919923169931" className="block text-sm">
                +91 99231 69931
              </a>
              <a href="mailto:gmgarad@gmail.com" className="block break-all text-sm">
                gmgarad@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
