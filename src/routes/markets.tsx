import { createFileRoute } from "@tanstack/react-router";
import { Reveal, RevealText } from "@/components/animation/primitives";
import { Container, SectionLabel } from "@/components/ui/site";
import { FinalCTA, MarketLinkage, MarketMap, PageHero } from "@/components/sections/shared";
import { images } from "@/data/company";

export const Route = createFileRoute("/markets")({
  head: () => ({
    meta: [
      { title: "Markets — Vashi, Pune, Surat, Hyderabad & Bengaluru | Farm Heritage" },
      {
        name: "description",
        content:
          "Farm Heritage despatches graded produce from Pandharpur directly to APMC yards, processors and retail chains in Vashi, Pune, Surat, Hyderabad and Bengaluru.",
      },
      { property: "og:title", content: "Markets — Farm Heritage Producer Company" },
      {
        property: "og:description",
        content:
          "Where our produce goes: terminal markets, processors and retail chains across western and southern India, with export in development.",
      },
      { property: "og:url", content: "/markets" },
    ],
    links: [{ rel: "canonical", href: "/markets" }],
  }),
  component: MarketsPage,
});

const buyers = [
  {
    title: "APMC terminal markets",
    body: "Bulk consignments into Vashi and other regulated yards, sized and timed to the day's arrivals.",
  },
  {
    title: "Processors",
    body: "Traceable, grade-consistent lots for pulping, juicing and value addition.",
  },
  {
    title: "Organised retail",
    body: "Uniform packs to specification for retail chains in Pune and Bengaluru.",
  },
  {
    title: "Export — in development",
    body: "We are building the compliance and packing capability to serve buyers in Europe and the Gulf.",
  },
];

function MarketsPage() {
  return (
    <>
      <PageHero
        label="Markets"
        title="Straight from Pandharpur to the buyer."
        intro="Own and hired transport moves member produce directly to APMC yards, processors and retail chains — cutting handling, cutting time and cutting the commissions that used to sit in between."
        image={images.grapes}
        alt="Grapes packed and ready for despatch to terminal markets"
      />

      <section className="py-14 md:py-24">
        <Container>
          <SectionLabel>Where we sell</SectionLabel>
          <RevealText
            text="Five markets, one origin."
            className="display-xl mt-6 max-w-[18ch] text-forest"
          />
        </Container>
        <Container className="mt-14">
          <MarketMap />
        </Container>
      </section>

      <section className="bg-cream py-14 md:py-24">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel>Who we sell to</SectionLabel>
            <RevealText
              text="Four kinds of buyer."
              className="display-xl mt-6 text-forest"
            />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ul className="divide-y divide-forest/12 border-y border-forest/12">
              {buyers.map((b, i) => (
                <li key={b.title}>
                  <Reveal delay={i * 0.06}>
                    <div className="py-7">
                      <h3 className="font-display text-xl text-forest">{b.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/65">{b.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-24">
        <Container>
          <SectionLabel>Despatch share</SectionLabel>
          <RevealText
            text="How volume splits across destinations."
            className="display-xl mt-6 max-w-[20ch] text-forest"
          />
          <div className="mt-12">
            <MarketLinkage />
          </div>
        </Container>
      </section>

      <FinalCTA
        title="Looking to source direct?"
        body="Buyers, processors and exporters can contract volume straight from the pack house at Pandharpur."
      />
    </>
  );
}
