import type { Metadata } from "next";
import PageHeader from "@/components/sections/PageHeader";
import { Section, Eyebrow } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import Parallax from "@/components/fx/Parallax";
import Media from "@/components/fx/Media";
import Button from "@/components/ui/Button";
import { INDUSTRIES, IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Speckdec serves commercial, residential, healthcare, education, industrial, hospitality, government, oil and gas, and infrastructure sectors across Nigeria.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sectors"
        title="The industries we shape across Nigeria."
        intro="Nine sectors, one partner. Speckdec brings sector-specific expertise and the same engineering discipline to every market we serve."
        image={IMG.facade}
        video={HERO_VIDEOS.drone}
      />

      {/* Quick grid */}
      <Section>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.slug} delay={i * 0.04}>
              <a
                href={`#${ind.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-concrete/10 bg-charcoal-2 px-5 py-5 transition-colors hover:border-steel/40"
              >
                <span className="text-lg text-paper">{ind.name}</span>
                <span className="font-mono text-xs text-ember">{ind.stat}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Immersive alternating */}
      <div>
        {INDUSTRIES.map((ind, i) => (
          <section
            key={ind.slug}
            id={ind.slug}
            className="relative scroll-mt-28 border-t border-concrete/10 py-20 md:py-28 container-px"
          >
            <div className="mx-auto max-w-[110rem]">
              <div className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
                <Parallax amount={50} className="overflow-hidden rounded-3xl [direction:ltr]">
                  <div className="relative aspect-[16/11]">
                    <Media src={ind.image} alt={ind.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                  </div>
                </Parallax>
                <div className="[direction:ltr]">
                  <Eyebrow>Sector {String(i + 1).padStart(2, "0")}</Eyebrow>
                  <h2 className="mt-5 text-4xl md:text-6xl">{ind.name}</h2>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-concrete-2">{ind.blurb}</p>
                  <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-concrete/15 px-4 py-2 font-mono text-xs uppercase tracking-wider text-ember">
                    {ind.stat} delivered
                  </p>
                  <div className="mt-8">
                    <Button href="/projects" variant="ghost" arrow>
                      Related projects
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
