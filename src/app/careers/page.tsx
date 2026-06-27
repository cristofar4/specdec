import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Briefcase, Check } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import Reveal, { Stagger, StaggerItem } from "@/components/fx/Reveal";
import Media from "@/components/fx/Media";
import Button from "@/components/ui/Button";
import { JOBS, CAREER_BENEFITS, COMPANY, IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your career at Speckdec Constructions. Explore open roles in engineering, operations, HSE, digital delivery and commercial across Nigeria.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build your future on landmark projects."
        intro="Join a team where engineering excellence, safety and growth go hand in hand. We invest in our people because they build everything we are known for."
        image={IMG.worker}
        video={HERO_VIDEOS.team}
      />

      {/* Benefits */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="overflow-hidden rounded-3xl">
            <div className="relative aspect-[4/3]">
              <Media src={IMG.engineers} alt="Speckdec team" fill className="object-cover" />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Why Speckdec" title={<>More than a job, a path</>} />
            <Stagger className="mt-8 grid gap-3 sm:grid-cols-2">
              {CAREER_BENEFITS.map((b) => (
                <StaggerItem key={b} className="flex items-start gap-3 rounded-2xl border border-concrete/10 bg-charcoal-2 p-4">
                  <Check className="mt-0.5 size-5 shrink-0 text-ember" />
                  <span className="text-sm text-concrete">{b}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Section>

      {/* Open roles */}
      <Section className="border-t border-concrete/10">
        <SectionHeading eyebrow="Open Positions" title={<>Current opportunities</>} />
        <div className="mt-12">
          {JOBS.map((j, i) => (
            <Reveal key={j.title} delay={i * 0.04}>
              <a
                href={`mailto:${COMPANY.careersEmail}?subject=Application: ${encodeURIComponent(j.title)}`}
                className="group grid grid-cols-1 items-center gap-4 border-t border-concrete/10 py-7 transition-colors hover:bg-white/[0.02] md:grid-cols-[1.5fr_1fr_1fr_auto] md:gap-8"
              >
                <h3 className="text-2xl text-paper transition-colors group-hover:text-ember">{j.title}</h3>
                <div className="flex items-center gap-2 text-sm text-concrete-2">
                  <Briefcase className="size-4 text-steel-2" /> {j.dept}
                </div>
                <div className="flex items-center gap-2 text-sm text-concrete-2">
                  <MapPin className="size-4 text-steel-2" /> {j.location}
                </div>
                <div className="flex items-center justify-between gap-4 md:justify-end">
                  <span className="rounded-full border border-concrete/15 px-3 py-1 text-xs text-concrete-2">{j.type}</span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-concrete/20 transition-all group-hover:border-ember group-hover:bg-ember group-hover:text-charcoal">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
          <div className="border-t border-concrete/10" />
        </div>

        <Reveal className="mt-14 rounded-3xl border border-concrete/10 bg-charcoal-2 p-8 text-center md:p-12">
          <h3 className="text-2xl md:text-3xl">Don&apos;t see your role?</h3>
          <p className="mx-auto mt-3 max-w-md text-concrete-2">
            We&apos;re always looking for exceptional builders. Send us your CV and tell us how you&apos;d
            contribute.
          </p>
          <div className="mt-7 flex justify-center">
            <Button href={`mailto:${COMPANY.careersEmail}`} arrow>
              Submit your CV
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
