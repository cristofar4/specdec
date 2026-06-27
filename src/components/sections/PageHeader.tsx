"use client";

import { motion } from "motion/react";
import SplitReveal from "@/components/fx/SplitReveal";
import { Eyebrow } from "@/components/ui/Section";
import Media from "@/components/fx/Media";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
}) {
  return (
    <header className="relative overflow-hidden pt-40 pb-20 md:pt-52 md:pb-28">
      {image && (
        <div className="absolute inset-0 -z-10">
          <Media src={image} alt="" fill priority className="scale-105 object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/80 to-charcoal" />
        </div>
      )}
      <div className="absolute inset-0 -z-10 blueprint-grid opacity-30" aria-hidden />
      <div className="container-px mx-auto max-w-[110rem]">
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
