import type { Metadata } from "next";
import { Leaf } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal, { Stagger, StaggerItem } from "@/components/fx/Reveal";
import Media from "@/components/fx/Media";
import { SUSTAINABILITY, IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "Speckdec builds responsibly, lower carbon concrete, renewable energy, water stewardship and circular materials across our developments.",
};

export default function SustainabilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Responsible Building"
        title="Building today with tomorrow in mind."
        intro="We believe great construction respects the communities and environment it serves. Sustainability is engineered into our materials, energy and waste from day one."
        image={IMG.tower}
        video={HERO_VIDEOS.drone}
      />

      <Section>
        <SectionHeading
          eyebrow="Our Commitments"
          title={<>Lower carbon. <span className="text-gradient-steel">Higher value.</span></>}
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
          {SUSTAINABILITY.map((s) => (
            <StaggerItem key={s.title} className="group relative overflow-hidden rounded-3xl border border-concrete/10 bg-charcoal-2 p-8">
              <div className="flex items-start justify-between">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-steel/40 text-steel-2">
                  <Leaf className="size-6" />
                </div>
                <div className="text-right">
                  <div className="font-display text-4xl font-semibold text-paper">{s.metric}</div>
                  <div className="font-mono text-[0.65rem] uppercase tracking-wider text-steel-2">{s.metricLabel}</div>
                </div>
              </div>
              <h3 className="mt-8 text-2xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-concrete-2">{s.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Statement band */}
      <Section className="border-t border-concrete/10">
        <Reveal className="relative overflow-hidden rounded-3xl">
          <div className="relative aspect-[21/9]">
            <Media src={IMG.campus} alt="Sustainable development" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/30" />
          </div>
          <div className="absolute inset-0 flex items-end">
            <div className="container-px max-w-3xl pb-10">
              <p className="font-display text-2xl leading-snug text-paper md:text-4xl">
                “The most sustainable building is the one engineered to last, designed once, built
                right, and cared for across its whole life.”
              </p>
              <p className="mt-5 text-sm text-steel-2">Speckdec Sustainability Charter</p>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
