import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, RevealText, ParallaxImage } from "@/components/animation/primitives";
import { CTA, Container, SectionLabel } from "@/components/ui/site";
import {
  CropShowcase,
  FinalCTA,
  MarketMap,
  ProcessSlider,
  StatsStrip,
  TextLink,
} from "@/components/sections/shared";
import { company, images, packHouseSteps, services, turnover } from "@/data/company";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Farm Heritage Producer Company — Farmers of the Bhima Valley" },
      {
        name: "description",
        content:
          "A farmer producer company in Pandharpur, Solapur: 266 shareholders across 15 villages aggregating, grading and marketing pomegranate, banana, grapes and vegetables.",
      },
      {
        property: "og:title",
        content: "Farm Heritage Producer Company — Farmers of the Bhima Valley",
      },
      {
        property: "og:description",
        content:
          "266 farmer shareholders across 15 villages. Aggregation, grading, storage and direct despatch from Pandharpur to markets across India.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: company.name,
          telephone: company.phone,
          email: company.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: company.registeredOffice,
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={images.hero}
          alt="Sunrise over pomegranate and banana farms near Pandharpur, Maharashtra"
          className="h-full w-full scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-forest/45" />
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="relative flex h-full flex-col justify-end pb-10 pt-28 sm:pb-16 md:pb-24 md:pt-24"
      >
        <Container>
          <SectionLabel className="text-ivory/70">{company.location}</SectionLabel>
          <RevealText
            as="h1"
            text="Farmers of the Bhima valley, selling together."
            className="mt-3 max-w-full text-[2.5rem] leading-[0.95] text-ivory sm:mt-8 sm:max-w-[15ch] sm:display-hero"
          />
          <div className="mt-6 flex flex-col gap-4 sm:mt-10 sm:gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal delay={0.4}>
              <p className="max-w-md text-sm leading-relaxed text-ivory/80 sm:text-[0.98rem]">
                Farm Heritage Producer Company Limited pools the harvest of 266 farmer
                shareholders across 15 villages of Pandharpur taluka — grading, packing and
                despatching it to markets that pay what the crop is worth.
              </p>
            </Reveal>
            <Reveal delay={0.55} className="flex flex-wrap gap-3 sm:gap-4">
              <CTA to="/produce">What we grow</CTA>
              <CTA
                to="/contact"
                variant="outline"
                className="border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest"
              >
                Work with us
              </CTA>
            </Reveal>
          </div>
        </Container>
      </motion.div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <StatsStrip />

      <section className="py-14 md:py-24">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel>Who we are</SectionLabel>
            <RevealText
              text="A company owned by the people who farm."
              className="display-xl mt-6 text-forest"
            />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="text-[1.02rem] leading-relaxed text-ink/75">
                Registered under the Registrar of Companies in January 2022, Farm Heritage is
                wholly owned by its member farmers. Every share belongs to someone who works
                the land around Pandharpur.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-ink/65">
                Individually, a grower sells a few tonnes at whatever the local agent offers.
                Together, we move volume — and volume changes the conversation with buyers in
                Vashi, Pune, Surat, Hyderabad and Bengaluru.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-forest/12 pt-8">
                {turnover.map((t) => (
                  <div key={t.year}>
                    <p className="label-micro text-ink/45">{t.year}</p>
                    <p className="mt-2 font-display text-xl text-forest">{t.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <TextLink to="/about">Read our story</TextLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CropShowcase />

      <section className="py-14 md:py-24">
        <Container>
          <SectionLabel>What we do</SectionLabel>
          <RevealText
            text="Six services between the field and the buyer."
            className="display-xl mt-6 max-w-[18ch] text-forest"
          />
          <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.n} delay={(i % 3) * 0.08}>
                <p className="label-micro text-forest/45">{s.n}</p>
                <h3 className="mt-4 font-display text-xl leading-snug text-forest">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSlider
        items={packHouseSteps}
        label="Pack house"
        heading="A harvest becomes a consignment here."
        ctaTo="/pack-house"
        ctaLabel="Full process"
      />

      <section className="bg-cream py-14 md:py-24">
        <Container>
          <SectionLabel>Where it goes</SectionLabel>
          <RevealText
            text="From Pandharpur to five terminal markets."
            className="display-xl mt-6 max-w-[18ch] text-forest"
          />
        </Container>
        <Container className="mt-14">
          <MarketMap />
        </Container>
      </section>

      <section className="py-14 md:py-24">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <ParallaxImage
              src={images.farmers}
              alt="Member farmers of Farm Heritage in the field"
              className="h-[60vh] w-full"
            />
          </div>
          <div className="flex flex-col justify-center md:col-span-5 md:col-start-8">
            <SectionLabel>Our members</SectionLabel>
            <RevealText
              text="266 shareholders. 15 villages. One balance sheet."
              className="display-xl mt-6 text-forest"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-sm leading-relaxed text-ink/70">
                Members receive technical guidance on integrated pest management,
                export-compliant practice and quality production — and a share of what the
                company earns.
              </p>
              <div className="mt-8">
                <TextLink to="/farmers">Meet the farmers</TextLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
