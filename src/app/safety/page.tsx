import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import Reveal, { Stagger, StaggerItem } from "@/components/fx/Reveal";
import Counter from "@/components/fx/Counter";
import Media from "@/components/fx/Media";
import { SAFETY_STATS, CERTIFICATIONS, SAFETY_PILLARS, IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Safety",
  description:
    "Speckdec's zero harm safety culture: triple ISO certification, training, quality assurance and risk management across every site.",
};

export default function SafetyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Health, Safety & Environment"
        title="Everyone home safe, every single day."
        intro="Safety is not a department at Speckdec, it is engineered into how we plan, build and lead. Our zero harm culture protects our people, partners and communities."
        image={IMG.worker}
        video={HERO_VIDEOS.team}
      />

      {/* Animated safety stats */}
      <Section>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-concrete/10 lg:grid-cols-4">
          {SAFETY_STATS.map((s) => (
            <div key={s.label} className="bg-charcoal-2 p-8">
              <div className="font-display text-4xl font-semibold text-ember md:text-5xl">
                <Counter to={s.value} suffix={s.suffix} decimals={s.value % 1 !== 0 ? (s.value < 1 ? 2 : 1) : 0} />
              </div>
              <div className="mt-3 text-sm text-concrete-2">{s.label}</div>
              <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-wider text-steel-2">{s.hint}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Pillars */}
      <Section className="border-t border-concrete/10">
        <SectionHeading
          eyebrow="Our Framework"
          title={<>Four pillars of a <span className="text-gradient-ember">zero harm</span> culture</>}
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
          {SAFETY_PILLARS.map((p, i) => (
            <StaggerItem key={p.title} className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-8">
              <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-ember/30 text-ember">
                  <ShieldCheck className="size-6" />
                </div>
                <span className="font-mono text-sm text-concrete-3">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-6 text-2xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-concrete-2">{p.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Certifications */}
      <Section className="border-t border-concrete/10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <Eyebrow>Accreditations</Eyebrow>
            <h2 className="mt-6 text-4xl md:text-5xl">Independently certified, annually audited</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-concrete-2">
              Our integrated management system is certified to international standards and verified
              by third party auditors every year.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {CERTIFICATIONS.map((c) => (
              <Reveal key={c.code} className="rounded-2xl border border-concrete/10 bg-charcoal-2 p-6 text-center">
                <div className="font-display text-xl font-semibold text-paper">{c.code}</div>
                <div className="mt-2 text-xs text-concrete-2">{c.name}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Quality + Risk image band */}
      <Section className="border-t border-concrete/10">
        <Reveal className="relative overflow-hidden rounded-3xl">
          <div className="relative aspect-[21/9]">
            <Media src={IMG.engineers} alt="Site safety briefing" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/70 to-transparent" />
          </div>
          <div className="absolute inset-0 flex items-center">
            <div className="container-px max-w-2xl">
              <h2 className="text-3xl md:text-5xl">Quality assurance and risk management, built in.</h2>
              <p className="mt-5 text-concrete-2">
                Inspection and test plans, hold points, permit to work systems and live risk
                registers govern every work package, so quality and safety are never left to chance.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
