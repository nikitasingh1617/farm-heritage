import { createFileRoute } from "@tanstack/react-router";
import { Reveal, RevealText } from "@/components/animation/primitives";
import { Container, SectionLabel } from "@/components/ui/site";
import { FinalCTA, PageHero, StatsStrip } from "@/components/sections/shared";
import { board, company, images, turnover } from "@/data/company";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Farm Heritage Producer Company Limited" },
      {
        name: "description",
        content:
          "Incorporated in 2022 under the Registrar of Companies, Farm Heritage is owned by 266 farmer shareholders in Pandharpur taluka, Solapur district, Maharashtra.",
      },
      { property: "og:title", content: "About — Farm Heritage Producer Company Limited" },
      {
        property: "og:description",
        content:
          "A farmer-owned producer company in Pandharpur: our origins, board of directors, turnover and compliance record.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const facts = [
  { k: "CIN", v: company.cin },
  { k: "PAN", v: company.pan },
  { k: "Udyam", v: company.udyam },
  { k: "Incorporation", v: company.incorporated },
  { k: "Licences", v: company.licences },
  { k: "Registered office", v: company.registeredOffice },
];

function AboutPage() {
  return (
    <>
      <PageHero
        label="About the company"
        title="Owned by farmers, run like a business."
        intro="Farm Heritage Producer Company Limited was registered in January 2022 to give growers around Pandharpur a single, credible counterparty to the market — one that grades honestly, pays transparently and belongs to them."
        image={images.land}
        alt="Farmland around Pandharpur seen from the air"
      />

      <StatsStrip />

      <section className="py-14 md:py-24">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel>Our story</SectionLabel>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <RevealText
              text="The problem was never the produce."
              className="display-xl text-forest"
            />
            <Reveal delay={0.1}>
              <p className="mt-8 text-[1.02rem] leading-relaxed text-ink/75">
                The Bhima valley grows some of the finest pomegranate, banana and grapes in
                Maharashtra. What growers lacked was scale at the point of sale. Selling a
                few tonnes at a time through layers of commission agents meant the farm gate
                captured the smallest share of the final price.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-ink/70">
                Farm Heritage was formed to change the unit of trade. We aggregate member
                lots, grade them to a consistent specification, hold them briefly when the
                market says wait, and move them directly to APMC yards, processors and retail
                chains. Every lot stays traceable to the farm it came from.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-ink/70">
                Turnover has grown from ₹5.48 lakh in our first part-year to ₹111.98 lakh in
                2022–23, with ₹97.67 lakh in 2023–24 as we invested in handling capacity.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 md:py-24">
        <Container>
          <SectionLabel>Board of directors</SectionLabel>
          <RevealText
            text="The people accountable for the company."
            className="display-xl mt-6 max-w-[18ch] text-forest"
          />
          <ul className="mt-14 divide-y divide-forest/12 border-y border-forest/12">
            {board.map((b, i) => (
              <li key={b.name}>
                <Reveal delay={i * 0.05}>
                  <div className="grid gap-2 py-7 md:grid-cols-12 md:items-baseline">
                    <span className="label-micro text-forest/40 md:col-span-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl text-forest md:col-span-5">
                      {b.name}
                    </span>
                    <span className="label-micro text-ink/60 md:col-span-3">{b.role}</span>
                    <span className="text-sm text-ink/60 md:col-span-3">{b.detail}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-14 md:py-24">
        <Container>
          <SectionLabel>Compliance & registration</SectionLabel>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {facts.map((f, i) => (
              <Reveal key={f.k} delay={(i % 3) * 0.06}>
                <p className="label-micro text-ink/45">{f.k}</p>
                <p className="mt-3 text-sm leading-relaxed text-forest">{f.v}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-forest/12 pt-8">
            {turnover.map((t) => (
              <div key={t.year}>
                <p className="label-micro text-ink/45">{t.year}</p>
                <p className="mt-2 font-display text-2xl text-forest">{t.value}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
