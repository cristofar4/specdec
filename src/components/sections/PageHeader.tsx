"use client";

import { motion } from "motion/react";
import SplitReveal from "@/components/fx/SplitReveal";
import { Eyebrow } from "@/components/ui/Section";
import Media from "@/components/fx/Media";
import { HERO_VIDEOS } from "@/lib/data";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  image,
  video = HERO_VIDEOS.default,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  /** poster + graceful fallback shown if the video cannot load */
  image?: string;
  /** looping background footage (defaults to the shared hero clip) */
  video?: string;
}) {
  return (
    <header className="relative flex min-h-[78vh] flex-col justify-end overflow-hidden pt-44 pb-20 md:min-h-[82vh] md:pb-28">
      {/* Poster / fallback image (also covers the video while it buffers) */}
      {image && (
        <div className="absolute inset-0 -z-30">
          <Media src={image} alt="" fill priority className="scale-105 object-cover" />
        </div>
      )}

      {/* Looping video background */}
      <div className="absolute inset-0 -z-20">
        <video
          className="size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={image}
        >
          <source src={video} type="video/mp4" />
        </video>
      </div>

      {/* Cinematic gradients + blueprint grid */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/80 via-charcoal/70 to-charcoal" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/85 via-transparent to-transparent" />
      <div className="absolute inset-0 -z-10 blueprint-grid opacity-20" aria-hidden />

      <div className="container-px mx-auto w-full max-w-[110rem]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitReveal as="h1" immediate className="mt-6 max-w-5xl text-[clamp(2.6rem,7vw,6rem)]">
          {title}
        </SplitReveal>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete-2"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </header>
  );
}
