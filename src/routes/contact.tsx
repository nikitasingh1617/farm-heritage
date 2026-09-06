import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Reveal, RevealText } from "@/components/animation/primitives";
import { CTA, Container, SectionLabel } from "@/components/ui/site";
import { PageHero } from "@/components/sections/shared";
import { company, images } from "@/data/company";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Directions — Farm Heritage, Pandharpur" },
      {
        name: "description",
        content:
          "Reach Farm Heritage Producer Company Limited at Babhulgaon, Pandharpur, Solapur. Phone, email, registered office and live map directions to the pack house.",
      },
      { property: "og:title", content: "Contact Farm Heritage Producer Company" },
      {
        property: "og:description",
        content:
          "Call, email or visit our pack house at Babhulgaon, Taluka Pandharpur — with live map and driving directions.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const MAP_QUERY =
  "Farm Heritage Producer Company Ltd, Babhulgaon - Gursale Road, At/Post - Babhulgaon, Taluka, Pandharpur, Maharashtra 413304";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;

const details = [
  { label: "Phone", value: company.phone, href: company.phoneHref },
  { label: "Email", value: company.email, href: `mailto:${company.email}` },
  { label: "Contact", value: company.contactPerson },
  { label: "Registered office", value: company.registeredOffice },
  { label: "Pack house & project site", value: company.projectSite },
  { label: "CIN", value: company.cin },
  { label: "Udyam", value: company.udyam },
];

function ContactPage() {
  const [sending, setSending] = useState(false);

  return (
    <>
      <PageHero
        label="Contact"
        title="Come and see the pack house."
        intro="Buyers, processors and growers around Pandharpur taluka are welcome. Call, write, or drive out to Babhulgaon — directions are below."
        image={images.packhouse}
        alt="Pack house at Babhulgaon, Pandharpur"
      />

      <section className="py-14 md:py-24">
        <Container className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <SectionLabel>Reach us</SectionLabel>
            <RevealText
              text="Speak to someone who farms."
              className="display-xl mt-6 text-forest"
            />
            <dl className="mt-10 divide-y divide-forest/12 border-y border-forest/12">
              {details.map((d, i) => (
                <Reveal key={d.label} delay={(i % 4) * 0.05}>
                  <div className="grid gap-1 py-5 sm:grid-cols-3 sm:gap-4">
                    <dt className="label-micro pt-1 text-[0.6rem] text-ink/45">
                      {d.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-ink/75 sm:col-span-2">
                      {d.href ? (
                        <a
                          href={d.href}
                          className="break-words text-forest underline-offset-4 transition-colors hover:text-leaf hover:underline"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <span className="break-words">{d.value}</span>
                      )}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSending(true);
                  const form = e.currentTarget;
                  setTimeout(() => {
                    setSending(false);
                    form.reset();
                    toast.success("Thank you — we'll be in touch shortly.");
                  }, 600);
                }}
                className="rounded-xl border border-forest/12 bg-card p-6 sm:p-9"
              >
                <p className="label-micro text-forest/70">Send an enquiry</p>
                <div className="mt-7 space-y-6">
                  {[
                    { id: "name", label: "Your name", type: "text", ac: "name" },
                    { id: "email", label: "Email", type: "email", ac: "email" },
                    { id: "phone", label: "Phone", type: "tel", ac: "tel" },
                  ].map((f) => (
                    <div key={f.id}>
                      <label
                        htmlFor={f.id}
                        className="label-micro block text-[0.6rem] text-ink/45"
                      >
                        {f.label}
                      </label>
                      <input
                        id={f.id}
                        name={f.id}
                        type={f.type}
                        autoComplete={f.ac}
                        required={f.id !== "phone"}
                        className="mt-2 w-full border-b border-forest/20 bg-transparent pb-2 text-base text-ink outline-none transition-colors focus:border-forest md:text-[0.95rem]"
                      />
                    </div>
                  ))}
                  <div>
                    <label
                      htmlFor="message"
                      className="label-micro block text-[0.6rem] text-ink/45"
                    >
                      What can we help with?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="mt-2 w-full resize-none border-b border-forest/20 bg-transparent pb-2 text-base text-ink outline-none transition-colors focus:border-forest md:text-[0.95rem]"
                    />
                  </div>
                </div>
                <div className="mt-9">
                  <CTA type="submit" disabled={sending} className="w-full justify-center sm:w-auto">
                    {sending ? "Sending…" : "Send enquiry"}
                  </CTA>
                </div>
              </form>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 md:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Directions</SectionLabel>
              <RevealText
                text="Babhulgaon, Taluka Pandharpur."
                className="display-xl mt-6 max-w-[16ch] text-forest"
              />
            </div>
            <CTA href={MAP_DIRECTIONS} variant="outline" className="self-start sm:self-auto">
              Open in Google Maps
            </CTA>
          </div>

          <Reveal>
            <div className="mt-10 overflow-hidden rounded-xl border border-forest/12 bg-ivory">
              <iframe
                title="Map showing Farm Heritage Producer Company Limited at Babhulgaon, Pandharpur"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0 md:h-[520px]"
              />
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal>
              <p className="label-micro text-[0.6rem] text-ink/45">By road</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                From Pandharpur town, take the Babhulgaon–Gursale Road east for roughly 20
                minutes. The pack house sits on the main road at Babhulgaon.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="label-micro text-[0.6rem] text-ink/45">Coordinates</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                17.7646° N, 75.3769° E — Babhulgaon, Taluka Pandharpur, Dist. Solapur,
                Maharashtra 413304.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="label-micro text-[0.6rem] text-ink/45">Visiting hours</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                Monday to Saturday, 9am–6pm. Please call{" "}
                <a href={company.phoneHref} className="text-forest hover:text-leaf">
                  {company.phone}
                </a>{" "}
                ahead of a visit during peak harvest.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
