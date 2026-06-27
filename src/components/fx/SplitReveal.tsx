"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type SplitRevealProps = {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  /** animate immediately on mount (hero) instead of on scroll */
  immediate?: boolean;
  delay?: number;
};

/**
 * Animated SplitText headline. Splits into lines + words and reveals them
 * with a staggered mask wipe. Uses GSAP SplitText (bundled, free in 3.13+).
 */
export default function SplitReveal({
  children,
  className,
  as = "h2",
  immediate = false,
  delay = 0,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }

      let split: { lines: Element[]; words: Element[]; revert: () => void } | null = null;

      const run = async () => {
        const { SplitText } = await import("gsap/SplitText");
        gsap.registerPlugin(SplitText);
        split = new SplitText(el, {
          type: "lines,words",
          linesClass: "split-line",
        }) as unknown as typeof split;
        gsap.set(el, { autoAlpha: 1 });

        const tween = gsap.from(split!.words, {
          yPercent: 115,
          rotateX: -40,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.045,
          delay,
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 82%",
                  once: true,
                },
              }),
        });

        return tween;
      };

      run();

      return () => {
        split?.revert();
      };
    },
    { scope: ref, dependencies: [children] },
  );

  return (
    <Tag ref={ref as never} className={cn("opacity-0 [perspective:800px]", className)}>
      {children}
    </Tag>
  );
}
