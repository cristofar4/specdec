import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin, Calendar, Wallet, Clock, Building } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import Media from "@/components/fx/Media";
import Button from "@/components/ui/Button";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const others = PROJECTS.filter((p) => p.slug !== slug).slice(0, 3);

  const meta = [
    { icon: Building, label: "Client", value: project.client },
    { icon: MapPin, label: "Location", value: project.location },
    { icon: Calendar, label: "Year", value: String(project.year) },
    { icon: Wallet, label: "Value", value: project.value },
    { icon: Clock, label: "Duration", value: project.duration },
  ];

  return (
    <>
      {/* Hero */}
      <header className="relative flex min-h-[78vh] flex-col justify-end overflow-hidden pb-16 pt-40">
        <div className="absolute inset-0 -z-10">
          <Media src={project.cover} alt={project.title} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/40" />
        </div>
        <div className="container-px mx-auto w-full max-w-[110rem]">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-concrete-2 hover:text-paper">
            <ArrowLeft className="size-4" /> All projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-charcoal/70 px-3 py-1 text-xs text-concrete backdrop-blur">{project.category}</span>
            <span className={`rounded-full px-3 py-1 text-xs ${project.status === "Ongoing" ? "bg-ember text-charcoal" : "bg-steel/20 text-steel-2"}`}>
              {project.status}
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl text-5xl md:text-7xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-concrete-2">{project.summary}</p>
        </div>
      </header>

      {/* Meta bar */}
      <div className="border-y border-concrete/10 bg-charcoal-2">
        <div className="container-px mx-auto grid max-w-[110rem] grid-cols-2 gap-px md:grid-cols-3 lg:grid-cols-5">
          {meta.map((m) => (
            <div key={m.label} className="px-2 py-7">
              <m.icon className="size-5 text-steel-2" />
              <div className="mt-3 font-mono text-[0.65rem] uppercase tracking-wider text-concrete-3">{m.label}</div>
              <div className="mt-1 text-paper">{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Results */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>Outcomes</Eyebrow>
            <h2 className="mt-6 text-4xl md:text-5xl">Measured results</h2>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {project.results.map((r) => (
              <Reveal key={r.label} className="rounded-3xl border border-concrete/10 bg-charcoal-2 p-7">
                <div className="font-display text-4xl font-semibold text-ember">{r.value}</div>
                <div className="mt-2 text-sm text-concrete-2">{r.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Scope + Timeline */}
      <Section className="border-t border-concrete/10">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>Scope of Works</Eyebrow>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.scope.map((s) => (
                <span key={s} className="rounded-full border border-concrete/20 px-4 py-2 text-sm text-concrete">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Construction Timeline</Eyebrow>
            <div className="mt-6">
              {project.timeline.map((t, i) => (
                <Reveal key={t.phase} delay={i * 0.06}>
                  <div className="flex gap-5 border-t border-concrete/10 py-5">
                    <div className="font-mono text-sm text-ember">{String(i + 1).padStart(2, "0")}</div>
                    <div>
                      <h3 className="text-lg text-paper">{t.phase}</h3>
                      <p className="mt-1 text-sm text-concrete-2">{t.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Gallery */}
      <Section className="border-t border-concrete/10">
        <Eyebrow>Gallery</Eyebrow>
        <h2 className="mt-6 mb-10 text-4xl md:text-5xl">Inside the build</h2>
        <ProjectGallery images={project.gallery} title={project.title} />
      </Section>

      {/* More projects */}
      <Section className="border-t border-concrete/10">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl">More projects</h2>
          <Button href="/projects" variant="ghost" arrow>
            View all
          </Button>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              data-cursor="hover"
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-concrete/10"
            >
              <Media src={p.cover} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-6">
                <span className="text-lg text-paper">{p.title}</span>
                <ArrowUpRight className="size-5 text-ember" />
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
