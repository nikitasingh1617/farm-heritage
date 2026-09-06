import { createFileRoute } from "@tanstack/react-router";
import { ParallaxImage, Reveal, RevealText } from "@/components/animation/primitives";
import { Container, SectionLabel } from "@/components/ui/site";
import { FinalCTA, PageHero, StatsStrip } from "@/components/sections/shared";
import { images, services } from "@/data/company";

export const Route = createFileRoute("/farmers")({
  head: () => ({
    meta: [
      { title: "Farmers — 266 Shareholders Across 15 Villages | Farm Heritage" },
      {
        name: "description",
        content:
          "Farm Heritage is owned by 266 farmer shareholders in Pandharpur taluka. Members get better farm-gate prices, advisory support and a share of the company's earnings.",
      },
      { property: "og:title", content: "Farmers — Farm Heritage Producer Company" },
      {
        property: "og:description",
        content:
          "Why growers around Pandharpur join Farm Heritage, what membership gives them, and how to become a shareholder.",
      },
      { property: "og:url", content: "/farmers" },
    ],
    links: [{ rel: "canonical", href: "/farmers" }],
  }),
  component: FarmersPage,
});

const benefits = [
  {
    n: "01",
    title: "A stronger price at the farm gate",
    body: "Volume selling removes the layers of commission that sit between a small lot and a terminal market buyer.",
  },
  {
    n: "02",
    title: "Assured offtake",
    body: "Members know their harvest has somewhere to go before it is cut, and it moves with minimum handling.",
  },
  {
    n: "03",
    title: "Technical advisory",
    body: "Guidance on integrated pest management, quality production and export-compliant practice through the season.",
  },
  {
    n: "04",
    title: "Shared ownership",
    body: "Shareholders own the company. Surplus earned by the business comes back to the people who grew the crop.",
  },
];

const steps = [
  "Speak to our team in Pandharpur about your holding and crops.",
  "Complete the share application and member records.",
  "Register your plots so lots can be traced back to your farm.",
  "Start delivering to the aggregation point in your village.",
];

function FarmersPage() {
  return (
    <>
      <PageHero
        label="Our farmers"
        title="The company is the farmers."
        intro="266 shareholders across 15 villages of Pandharpur taluka own Farm Heritage. Membership is not a supplier contract — it is a shareholding in the business that sells your harvest."
        image={images.farmers}
        alt="Member farmers of Farm Heritage standing in their fields"
      />

      <StatsStrip />

      <section className="py-14 md:py-24">
        <Container>
          <SectionLabel>Why members join</SectionLabel>
          <RevealText
            text="What membership actually changes."
            className="display-xl mt-6 max-w-[18ch] text-forest"
          />
          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.n} delay={(i % 2) * 0.08}>
                <p className="label-micro text-forest/45">{b.n}</p>
                <h3 className="mt-4 font-display text-2xl leading-snug text-forest">
                  {b.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{b.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden">
        <ParallaxImage
          src={images.land}
          alt="Member farmland around Pandharpur taluka, seen from above"
          className="h-[38vh] w-full md:h-[48vh]"
          distance={50}
        />
        <div className="absolute inset-0 bg-forest/35" />
        <p className="absolute bottom-6 left-1/2 w-full -translate-x-1/2 px-5 text-center text-xs uppercase tracking-[0.22em] text-ivory/85 md:bottom-8 md:text-sm">
          15 villages of Pandharpur taluka — one shareholding
        </p>
      </section>

      <section className="bg-cream py-14 md:py-24">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel>What we provide</SectionLabel>
            <RevealText
              text="Services members can rely on."
              className="display-xl mt-6 text-forest"
            />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ul className="divide-y divide-forest/12 border-y border-forest/12">
              {services.map((s, i) => (
                <li key={s.n}>
                  <Reveal delay={i * 0.05}>
                    <div className="py-6">
                      <div className="flex items-baseline gap-4">
                        <span className="label-micro text-forest/40">{s.n}</span>
                        <h3 className="font-display text-xl text-forest">{s.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-ink/65">{s.body}</p>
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
          <SectionLabel>Becoming a member</SectionLabel>
          <RevealText
            text="Four steps to join the company."
            className="display-xl mt-6 max-w-[18ch] text-forest"
          />
          <ol className="mt-14 grid gap-10 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s} delay={i * 0.07}>
                <li>
                  <p className="font-display text-[3.4rem] leading-none text-forest/15">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink/70">{s}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <FinalCTA
        title="Farming near Pandharpur?"
        body="Growers in and around the taluka can apply to become shareholders. Call the office or send us a note and we will walk you through it."
      />
    </>
  );
}
