import type { Metadata } from "next";
import PageHeader from "@/components/sections/PageHeader";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import Reveal, { Stagger, StaggerItem } from "@/components/fx/Reveal";
import Parallax from "@/components/fx/Parallax";
import Media from "@/components/fx/Media";
import Counter from "@/components/fx/Counter";
import { COMPANY, VALUES, TIMELINE, LEADERSHIP, STATS, IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Speckdec Constructions Co. Ltd, two decades of engineering excellence, our mission, vision, values, leadership and corporate history.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Speckdec"
        title="Engineering trust into every structure we build."
        intro={`Founded in ${COMPANY.founded} in Yenagoa, Speckdec has grown into one of Nigeria's most respected construction, engineering and infrastructure companies, built on precision, safety and integrity.`}
        image={IMG.site}
        video={HERO_VIDEOS.site}
      />

      {/* Mission / Vision */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-8 md:p-12">
            <Eyebrow>Our Mission</Eyebrow>
            <p className="mt-6 font-display text-2xl leading-snug text-paper md:text-3xl">
              To deliver world-class construction and infrastructure that empowers communities and
              advances Nigeria, safely, sustainably and on promise.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-8 md:p-12">
            <Eyebrow>Our Vision</Eyebrow>
            <p className="mt-6 font-display text-2xl leading-snug text-paper md:text-3xl">
              To be West Africa&apos;s most trusted builder, defined by engineering precision, a
              zero harm culture and an unwavering commitment to quality.
            </p>
          </Reveal>
        </div>

        {/* Stat band */}
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-concrete/10 md:grid-cols-3 lg:grid-cols-5">
          {STATS.map((s) => (
            <div key={s.label} className="bg-charcoal-2 p-7">
              <div className="font-display text-4xl font-semibold text-paper">
                <Counter to={s.value} suffix={s.suffix} decimals={s.value % 1 !== 0 ? 1 : 0} />
              </div>
              <div className="mt-2 text-sm text-concrete-2">{s.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Story with parallax */}
      <Section className="border-t border-concrete/10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Parallax amount={60} className="overflow-hidden rounded-3xl">
            <div className="relative aspect-[4/5]">
              <Media src={IMG.crane} alt="Speckdec construction site" fill className="object-cover" />
            </div>
          </Parallax>
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title={<>From a Delta contractor to a national builder</>}
            />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-concrete-2">
              <p>
                Speckdec began with a single river crossing in Bayelsa State and a conviction that
                Nigerian infrastructure deserved international engineering standards.
              </p>
              <p>
                Two decades on, our integrated teams deliver towers, hospitals, estates, factories,
                roads and bridges across nine states, with the same rigour that defined our first
                project.
              </p>
              <p>
                Today we combine BIM driven coordination, lean construction and a deeply embedded
                safety culture to give clients the one thing they value most: certainty.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="border-t border-concrete/10">
        <SectionHeading
          eyebrow="Core Values"
          title={<>The principles we <span className="text-gradient-ember">build on</span></>}
          align="center"
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v) => (
            <StaggerItem key={v.title} className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-8">
              <h3 className="text-xl text-paper">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-concrete-2">{v.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Timeline */}
      <Section className="border-t border-concrete/10">
        <SectionHeading eyebrow="Corporate Timeline" title={<>Milestones along the way</>} />
        <div className="mt-14 space-y-0">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.05}>
              <div className="grid grid-cols-1 gap-4 border-t border-concrete/10 py-8 md:grid-cols-[160px_1fr] md:gap-12">
                <div className="font-display text-3xl font-semibold text-ember">{t.year}</div>
                <div>
                  <h3 className="text-2xl text-paper">{t.title}</h3>
                  <p className="mt-2 max-w-2xl text-concrete-2">{t.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <Section className="border-t border-concrete/10">
        <SectionHeading
          eyebrow="Leadership"
          title={<>The people behind the precision</>}
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP.map((p) => (
            <StaggerItem key={p.name} className="group overflow-hidden rounded-3xl border border-concrete/10 bg-charcoal-2">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Media src={p.image} alt={p.name} fill className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-lg text-paper">{p.name}</h3>
                <p className="text-sm text-steel-2">{p.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-concrete-2">{p.bio}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </>
  );
}
