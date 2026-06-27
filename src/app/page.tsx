import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Leaf } from "lucide-react";
import Hero from "@/components/sections/Hero";
import IndustriesScroll from "@/components/sections/IndustriesScroll";
import Testimonials from "@/components/sections/Testimonials";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import Reveal, { Stagger, StaggerItem } from "@/components/fx/Reveal";
import SplitReveal from "@/components/fx/SplitReveal";
import Parallax from "@/components/fx/Parallax";
import Media from "@/components/fx/Media";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/ui/ServiceCard";
import ProjectCard from "@/components/ui/ProjectCard";
import Counter from "@/components/fx/Counter";
import { SERVICES, PROJECTS, PROCESS, IMG, SAFETY_STATS } from "@/lib/data";

export default function Home() {
  const featured = PROJECTS.slice(0, 5);

  return (
    <>
      <Hero />

      {/* ABOUT / INTRO */}
      <Section id="about" className="border-t border-concrete/10">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <SplitReveal as="h2" className="mt-6 text-4xl md:text-6xl">
              Two decades of building Nigeria's future, one landmark at a time.
            </SplitReveal>
            <Reveal delay={0.1} className="mt-8 max-w-xl text-lg leading-relaxed text-concrete-2">
              From riverine bridges in the Niger Delta to Grade A towers in Lagos, Speckdec unites
              civil, structural and building expertise under one standard: engineering precision
              delivered safely, on programme and on budget.
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/about" arrow>
                Our Story
              </Button>
              <Button href="/services" variant="ghost" arrow>
                What We Do
              </Button>
            </div>
          </div>

          <div className="relative">
            <Parallax amount={50} className="overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/5]">
                <Media src={IMG.engineers} alt="Speckdec engineering team on site" fill className="object-cover" />
              </div>
            </Parallax>
            <div className="glass-strong absolute -bottom-6 -left-6 max-w-[60%] rounded-2xl p-6">
              <div className="font-display text-4xl font-semibold text-paper">
                <Counter to={480} suffix="+" />
              </div>
              <p className="mt-1 text-sm text-concrete-2">Projects delivered across nine states</p>
            </div>
          </div>
        </div>
      </Section>

      {/* SERVICES PREVIEW */}
      <Section className="border-t border-concrete/10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                Twelve disciplines. <span className="text-gradient-steel">One standard.</span>
              </>
            }
            description="A fully integrated contractor covering every stage from civil works and structures to design and build delivery."
          />
          <Button href="/services" variant="ghost" arrow>
            All Services
          </Button>
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
          {SERVICES.slice(0, 6).map((s, i) => (
            <StaggerItem key={s.slug}>
              <ServiceCard service={s} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* PROJECTS SHOWCASE */}
      <Section className="border-t border-concrete/10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title={
              <>
                Landmarks that <span className="text-gradient-ember">define skylines</span>
              </>
            }
          />
          <Button href="/projects" variant="ghost" arrow>
            View Portfolio
          </Button>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ProjectCard project={featured[0]} large />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <ProjectCard project={featured[1]} large />
          </Reveal>
          {featured.slice(2, 5).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className="lg:col-span-4">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* INDUSTRIES (horizontal scroll) */}
      <IndustriesScroll />

      {/* SAFETY + SUSTAINABILITY DUAL BAND */}
      <Section className="border-t border-concrete/10">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="group relative overflow-hidden rounded-3xl border border-concrete/10 p-8 md:p-12">
            <Media src={IMG.worker} alt="" fill className="object-cover opacity-20 transition-opacity duration-700 group-hover:opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal/90 to-steel-deep/40" />
            <div className="relative z-10">
              <div className="flex size-14 items-center justify-center rounded-2xl border border-ember/30 text-ember">
                <ShieldCheck className="size-7" />
              </div>
              <h3 className="mt-8 text-3xl md:text-4xl">A zero harm culture</h3>
              <p className="mt-4 max-w-md text-concrete-2">
                Safety is engineered into everything we do, triple ISO certified, independently
                audited, and proven across millions of incident free man hours.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                {SAFETY_STATS.slice(0, 2).map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-3xl font-semibold text-paper">
                      <Counter to={s.value} suffix={s.suffix} decimals={s.value % 1 !== 0 ? 1 : 0} />
                    </div>
                    <div className="mt-1 text-xs text-concrete-3">{s.label}</div>
                  </div>
                ))}
              </div>
              <Link href="/safety" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-paper hover:text-ember">
                Our safety commitment <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="group relative overflow-hidden rounded-3xl border border-concrete/10 p-8 md:p-12">
            <Media src={IMG.tower} alt="" fill className="object-cover opacity-20 transition-opacity duration-700 group-hover:opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal/90 to-steel-deep/40" />
            <div className="relative z-10">
              <div className="flex size-14 items-center justify-center rounded-2xl border border-steel/40 text-steel-2">
                <Leaf className="size-7" />
              </div>
              <h3 className="mt-8 text-3xl md:text-4xl">Building responsibly</h3>
              <p className="mt-4 max-w-md text-concrete-2">
                Lower carbon concrete, solar microgrids and circular materials, we build for
                communities and the generations who inherit them.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <div className="font-display text-3xl font-semibold text-paper">−40%</div>
                  <div className="mt-1 text-xs text-concrete-3">Embodied carbon</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-paper">2.4 MW</div>
                  <div className="mt-1 text-xs text-concrete-3">Solar deployed</div>
                </div>
              </div>
              <Link href="/sustainability" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-paper hover:text-steel-2">
                Our sustainability roadmap <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* PROCESS */}
      <Section className="border-t border-concrete/10">
        <SectionHeading
          eyebrow="How We Deliver"
          title={
            <>
              A disciplined path from <span className="text-gradient-steel">brief to handover</span>
            </>
          }
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.08} className="relative rounded-3xl border border-concrete/10 bg-charcoal-2 p-7">
              <div className="font-mono text-sm text-ember">{p.no}</div>
              <h3 className="mt-6 text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-concrete-2">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Testimonials />
    </>
  );
}
