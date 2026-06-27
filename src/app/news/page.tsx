import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Section";
import Reveal, { Stagger, StaggerItem } from "@/components/fx/Reveal";
import Media from "@/components/fx/Media";
import { NEWS, IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "News & Insights",
  description: "Project milestones, company announcements and engineering insights from Speckdec Constructions.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });
}

export default function NewsPage() {
  const [lead, ...rest] = NEWS;
  return (
    <>
      <PageHeader
        eyebrow="News & Insights"
        title="What we are building and learning."
        intro="Milestones, announcements and perspectives from across the Speckdec portfolio."
        image={IMG.highrise}
        video={HERO_VIDEOS.city}
      />

      <Section>
        {/* Lead story */}
        <Reveal>
          <a href="#" className="group grid gap-8 overflow-hidden rounded-3xl border border-concrete/10 bg-charcoal-2 lg:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
              <Media src={lead.image} alt={lead.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full bg-ember/15 px-3 py-1 font-medium text-ember">{lead.category}</span>
                <span className="text-concrete-3">{formatDate(lead.date)}</span>
              </div>
              <h2 className="mt-5 text-3xl md:text-4xl">{lead.title}</h2>
              <p className="mt-4 text-concrete-2">{lead.excerpt}</p>
              <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-paper group-hover:text-ember">
                Read article <ArrowUpRight className="size-4" />
              </span>
            </div>
          </a>
        </Reveal>

        {/* Grid */}
        <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((n) => (
            <StaggerItem key={n.slug}>
              <a href="#" className="group flex h-full flex-col overflow-hidden rounded-3xl border border-concrete/10 bg-charcoal-2">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Media src={n.image} alt={n.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="rounded-full bg-steel/15 px-2.5 py-1 font-medium text-steel-2">{n.category}</span>
                    <span className="text-concrete-3">{formatDate(n.date)}</span>
                  </div>
                  <h3 className="mt-4 text-xl text-paper transition-colors group-hover:text-ember">{n.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-concrete-2">{n.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-paper group-hover:text-ember">
                    Read more <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </>
  );
}
