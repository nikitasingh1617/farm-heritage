import { Link } from "@tanstack/react-router";
import { company, navLinks } from "@/data/company";
import { RevealText } from "@/components/animation/primitives";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-ivory">
      <div className="container-edge py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="h-24" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
              A farmer-owned company from Pandharpur, Solapur — aggregating, grading
              and marketing fruit and vegetables for organised buyers across India.
            </p>
            <p className="label-micro mt-6 text-gold">{company.tagline}</p>
          </div>

          <div className="md:col-span-3">
            <p className="label-micro text-ivory/45">Navigate</p>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-ivory/80 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8 md:col-span-4">
            <div>
              <p className="label-micro text-ivory/45">Contact</p>
              <a
                href={company.phoneHref}
                className="mt-4 block text-sm text-ivory/85 hover:text-gold"
              >
                {company.phone}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="block text-sm text-ivory/85 hover:text-gold"
              >
                {company.email}
              </a>
            </div>
            <div>
              <p className="label-micro text-ivory/45">Registered office</p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/70">
                {company.registeredOffice}
              </p>
            </div>
            <div>
              <p className="label-micro text-ivory/45">Compliance</p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/70">
                CIN: {company.cin}
                <br />
                PAN: {company.pan}
                <br />
                Udyam: {company.udyam}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-ivory/12 pt-12">
          <RevealText
            as="p"
            text="Together we grow. Together we prosper."
            className="font-display text-[clamp(2rem,7vw,6rem)] leading-[0.9] tracking-tight text-ivory/90"
          />
          <p className="mt-10 text-xs text-ivory/45">
            © {new Date().getFullYear()} {company.name}. {company.incorporated}.
          </p>
        </div>
      </div>
    </footer>
  );
}
