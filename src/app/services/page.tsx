import type { Metadata } from "next";
import PageHeader from "@/components/sections/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal, { Stagger, StaggerItem } from "@/components/fx/Reveal";
import ServiceCard from "@/components/ui/ServiceCard";
import Media from "@/components/fx/Media";
import Button from "@/components/ui/Button";
import { SERVICES, PROCESS, IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Speckdec's twelve construction and engineering disciplines, commercial, residential, industrial, infrastructure, civil, roads, bridges, structural, project management, renovation, maintenance and design and build.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Twelve disciplines, delivered to one uncompromising standard."
        intro="Whether you need a single specialist service or fully integrated design and build delivery, Speckdec brings the same engineering rigour and safety culture to every package."
        image={IMG.steel}
        video={HERO_VIDEOS.crane}
      />

      <Section>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
          {SERVICES.map((s, i) => (
            <StaggerItem key={s.slug}>
              <ServiceCard service={s} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Detail spotlight, alternating */}
      <Section className="border-t border-concrete/10">
        <SectionHeading
          eyebrow="In Detail"
          title={<>Depth across the <span className="text-gradient-steel">full lifecycle</span></>}
        />
        <div className="mt-16 space-y-24">
          {SERVICES.slice(0, 4).map((s, i) => (
            <Reveal key={s.slug}>
              <div className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
                <div className="overflow-hidden rounded-3xl [direction:ltr]">
                  <div className="relative aspect-[16/11]">
                    <Media src={s.image} alt={s.title} fill className="object-cover" />
                  </div>
                </div>
                <div className="[direction:ltr]">
                  <span className="font-mono text-sm text-ember">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-3xl md:text-4xl">{s.title}</h3>
                  <p className="mt-5 text-lg leading-relaxed text-concrete-2">{s.description}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-3">
                    {s.capabilities.map((c) => (
                      <li key={c} className="flex items-center gap-2 text-sm text-concrete">
                        <span className="size-1.5 rounded-full bg-ember" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section className="border-t border-concrete/10">
        <SectionHeading eyebrow="Our Method" title={<>How we turn ambition into asset</>} align="center" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.08} className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-7">
              <div className="font-mono text-sm text-ember">{p.no}</div>
              <h3 className="mt-6 text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-concrete-2">{p.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <Button href="/contact" size="lg" arrow>
            Discuss your project
          </Button>
        </div>
      </Section>
    </>
  );
}
