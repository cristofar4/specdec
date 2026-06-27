"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Media from "@/components/fx/Media";
import Icon from "@/components/ui/Icon";
import type { Service } from "@/lib/data";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      id={service.slug}
      href={`/services#${service.slug}`}
      data-cursor="hover"
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-concrete/10 bg-charcoal-2 p-7 transition-colors duration-500 hover:border-steel/40 scroll-mt-32"
    >
      {/* hover image reveal */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
        <Media src={service.image} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/85 to-charcoal/70" />
      </div>

      <div className="relative z-10 flex items-start justify-between">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-concrete/15 bg-charcoal/60 text-steel-2 transition-colors duration-500 group-hover:border-ember/50 group-hover:text-ember">
          <Icon name={service.icon} className="size-6" />
        </div>
        <span className="font-mono text-xs text-concrete-3">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="relative z-10 mt-8 text-2xl">{service.title}</h3>
      <p className="relative z-10 mt-3 text-sm leading-relaxed text-concrete-2">{service.excerpt}</p>

      <div className="relative z-10 mt-6 flex flex-wrap gap-2">
        {service.capabilities.slice(0, 3).map((c) => (
          <span
            key={c}
            className="rounded-full border border-concrete/15 px-3 py-1 text-[0.7rem] text-concrete-2"
          >
            {c}
          </span>
        ))}
      </div>

      <span className="relative z-10 mt-7 inline-flex items-center gap-2 text-sm font-medium text-paper">
        Explore service
        <ArrowUpRight className="size-4 text-ember transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
