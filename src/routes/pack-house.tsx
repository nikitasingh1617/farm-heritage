import { createFileRoute } from "@tanstack/react-router";
import { Reveal, RevealText, ImageReveal } from "@/components/animation/primitives";
import { Container, SectionLabel } from "@/components/ui/site";
import { FinalCTA, PageHero, ProcessSlider } from "@/components/sections/shared";
import { images, packHouseSteps } from "@/data/company";

export const Route = createFileRoute("/pack-house")({
  head: () => ({
    meta: [
      { title: "Pack House — Grading, Storage & Despatch | Farm Heritage" },
      {
        name: "description",
        content:
          "Our Babhulgaon pack house receives, washes, sorts, grades, packs, stores and despatches member produce with lot-level traceability back to the farm.",
      },
      { property: "og:title", content: "Pack House — Farm Heritage Producer Company" },
      {
        property: "og:description",
        content:
          "Seven steps from field heat to despatch: how Farm Heritage handles produce at the Babhulgaon pack house.",
      },
      { property: "og:url", content: "/pack-house" },
    ],
    links: [{ rel: "canonical", href: "/pack-house" }],
  }),
  component: PackHousePage,
});

const capabilities = [
  {
    title: "Cold and ambient holding",
    body: "Short-duration storage lets us time despatch to the market rather than to the harvest calendar.",
  },
  {
    title: "Lot-level traceability",
    body: "Every crate carries the identity of the member farm it came from — what processors, exporters and organised retail now require.",
  },
  {
    title: "Own transport",
    body: "Company-owned pick-up plus hired fleet, moving consignments directly to buyers without intermediate handling.",
  },
  {
    title: "Buyer-specification packing",
    body: "Crates and cartons packed and labelled to the grade each buyer contracts for, consignment after consignment.",
  },
];

function PackHousePage() {
  return (
    <>
      <PageHero
        label="Pack house"
        title="Where the harvest becomes a consignment."
        intro="Our facility at Babhulgaon, Taluka Pandharpur, is where member lots are received, cleaned, graded and packed — the point at which a field crop becomes something a terminal market or a processor will contract for."
        image={images.packhouse}
        alt="Produce being graded and packed at the Farm Heritage pack house"
      />

      <ProcessSlider
        items={packHouseSteps}
        label="The line"
        heading="Seven steps from field heat to despatch."
      />

      <section className="bg-cream py-14 md:py-24">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel>Capabilities</SectionLabel>
            <RevealText
              text="Built for buyers who need consistency."
              className="display-xl mt-6 text-forest"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-sm leading-relaxed text-ink/70">
                Project site: {`Babhulgaon, Taluka Pandharpur, Dist. Solapur`} — the same
                catchment our 266 members farm.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ul className="divide-y divide-forest/12 border-y border-forest/12">
              {capabilities.map((c, i) => (
                <li key={c.title}>
                  <Reveal delay={i * 0.06}>
                    <div className="py-7">
                      <h3 className="font-display text-xl text-forest">{c.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/65">{c.body}</p>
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
          <SectionLabel>What leaves the line</SectionLabel>
          <RevealText
            text="Two consignments, graded to spec."
            className="display-xl mt-4 max-w-[20ch] text-forest"
          />
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8">
            {[
              {
                n: "01",
                image: images.vegetables,
                alt: "Graded vegetables crated for despatch",
                caption:
                  "Vegetables graded and crated at the aggregation point, ready for same-day despatch.",
              },
              {
                n: "02",
                image: images.banana,
                alt: "Banana bunches cut to buyer specification and staged for despatch",
                caption:
                  "Banana bunches cut to buyer specification — our largest cropped area moving through the same line.",
              },
            ].map((item) => (
              <figure key={item.n}>
                <div className="relative">
                  <ImageReveal
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[4/5] w-full sm:aspect-[3/4]"
                  />
                  <span className="label-micro absolute left-4 top-4 rounded-full bg-forest/85 px-2.5 py-1 text-[0.6rem] text-ivory backdrop-blur-sm">
                    {item.n} / 02
                  </span>
                </div>
                <figcaption className="mt-3 text-sm text-ink/60">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA
        title="Need a reliable supplier?"
        body="We despatch graded, traceable consignments to APMC yards, processors and retail chains across western and southern India."
      />
    </>
  );
}
