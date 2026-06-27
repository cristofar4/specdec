"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import Media from "@/components/fx/Media";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ProjectCard({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="hover"
      className={cn(
        "group relative block overflow-hidden rounded-3xl border border-concrete/10 bg-charcoal-2",
        large ? "aspect-[16/10]" : "aspect-[4/5]",
      )}
    >
      <Media
        src={project.cover}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />

      <div className="absolute left-5 top-5 flex items-center gap-2">
        <span className="rounded-full bg-charcoal/70 px-3 py-1 text-[0.7rem] font-medium text-concrete backdrop-blur">
          {project.category}
        </span>
        {project.status === "Ongoing" && (
          <span className="rounded-full bg-ember/90 px-3 py-1 text-[0.7rem] font-medium text-charcoal">
            Ongoing
          </span>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <div className="flex items-center gap-2 text-xs text-concrete-2">
          <MapPin className="size-3.5 text-steel-2" />
          {project.location}
          <span className="text-concrete-3">· {project.year}</span>
        </div>
        <h3 className={cn("mt-3 font-display font-semibold tracking-tight", large ? "text-3xl md:text-4xl" : "text-2xl")}>
          {project.title}
        </h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-concrete-2">{project.client}</span>
          <span className="flex size-10 items-center justify-center rounded-full border border-concrete/20 text-paper transition-all duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-charcoal">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
