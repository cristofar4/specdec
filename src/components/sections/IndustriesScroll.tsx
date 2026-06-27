"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Section";
import Media from "@/components/fx/Media";
import { INDUSTRIES } from "@/lib/data";

export default function IndustriesScroll() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || window.innerWidth < 1024) return;
      const trackEl = track.current!;
      const amount = trackEl.scrollWidth - window.innerWidth;

      gsap.to(trackEl, {
        x: -amount,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${amount + window.innerHeight * 0.6}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden border-t border-concrete/10 bg-void py-20 lg:h-screen lg:py-0">
      <div className="absolute inset-0 blueprint-grid opacity-25" aria-hidden />
      <div className="container-px relative mx-auto flex max-w-[110rem] flex-col pt-10 lg:h-full lg:justify-center">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2 className="mt-5 max-w-xl text-4xl md:text-6xl">
              Sectors we <span className="text-gradient-ember">shape</span>
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-concrete-3 lg:block">
            Scroll to traverse the nine sectors where Speckdec delivers landmark work.
          </p>
        </div>

        <div
          ref={track}
          className="mt-10 flex gap-5 overflow-x-auto pb-4 lg:overflow-visible lg:pb-0 [scrollbar-width:none]"
        >
          {INDUSTRIES.map((ind, idx) => (
            <Link
              key={ind.slug}
              href={`/industries#${ind.slug}`}
              data-cursor="hover"
              className="group relative flex aspect-[3/4] w-[78vw] shrink-0 flex-col justify-end overflow-hidden rounded-3xl border border-concrete/10 sm:w-[60vw] md:w-[42vw] lg:h-[60vh] lg:w-[26vw]"
            >
              <Media src={ind.image} alt={ind.name} fill className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
              <div className="relative z-10 p-7">
                <span className="font-mono text-xs text-steel-2">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-3xl">{ind.name}</h3>
                <p className="mt-2 text-sm text-concrete-2">{ind.blurb}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-ember">{ind.stat}</span>
                  <ArrowUpRight className="size-5 text-paper transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
