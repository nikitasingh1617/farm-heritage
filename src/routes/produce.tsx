import { createFileRoute } from "@tanstack/react-router";
import { Reveal, RevealText } from "@/components/animation/primitives";
import { Container, SectionLabel } from "@/components/ui/site";
import { CropShowcase, FinalCTA, PageHero } from "@/components/sections/shared";
import { crops, images } from "@/data/company";

export const Route = createFileRoute("/produce")({
  head: () => ({
    meta: [
      { title: "Produce — Pomegranate, Banana, Grapes & Vegetables" },
      {
        name: "description",
        content:
          "Pomegranate, banana, grapes, capsicum, tomato, okra, chilli, watermelon and ridge gourd grown across 15 villages of Pandharpur taluka, with area and productivity per crop.",
      },
      { property: "og:title", content: "Produce — Farm Heritage Producer Company" },
      {
        property: "og:description",
        content:
          "What our member farms grow: crop-by-crop area under cultivation and average productivity across the Bhima valley.",
      },
      { property: "og:url", content: "/produce" },
    ],
    links: [{ rel: "canonical", href: "/produce" }],
  }),
  component: ProducePage,
});

function ProducePage() {
  return (
    <>
      <PageHero
        label="Produce"
        title="Nine crops, one specification."
        intro="Our members farm fruit and vegetables across the Bhima valley. Every crop is aggregated, graded and packed to a consistent standard so buyers get the same consignment every time."
        image={images.pomegranate}
        alt="Freshly harvested pomegranates from member farms"
      />

      <CropShowcase />

      <section className="py-14 md:py-24">
        <Container>
          <SectionLabel>Crop register</SectionLabel>
          <RevealText
            text="Area and productivity across member farms."
            className="display-xl mt-6 max-w-[18ch] text-forest"
          />
          <div className="mt-14 border-t border-forest/12">
            <div className="hidden grid-cols-12 gap-6 py-4 md:grid">
              <span className="label-micro col-span-4 text-ink/45">Crop</span>
              <span className="label-micro col-span-2 text-ink/45">Area</span>
              <span className="label-micro col-span-2 text-ink/45">Productivity</span>
              <span className="label-micro col-span-4 text-ink/45">Notes</span>
            </div>
            <ul className="divide-y divide-forest/12 border-t border-forest/12">
              {crops.map((c, i) => (
                <li key={c.name}>
                  <Reveal delay={Math.min(i, 6) * 0.04}>
                    <div className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6">
                      <span className="col-span-4 font-display text-2xl text-forest">
                        {c.name}
                      </span>
                      <span className="col-span-2 text-sm text-ink/70">{c.area}</span>
                      <span className="col-span-2 text-sm text-ink/70">{c.productivity}</span>
                      <span className="col-span-4 text-sm leading-relaxed text-ink/60">
                        {c.note}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <FinalCTA
        title="Buying in volume?"
        body="Tell us the crop, grade and quantity you need. We aggregate to specification and despatch directly from Pandharpur."
      />
    </>
  );
}
