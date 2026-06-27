"use client";

import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import SplitReveal from "@/components/fx/SplitReveal";
import Counter from "@/components/fx/Counter";
import Button from "@/components/ui/Button";
import SceneCanvas from "@/components/three/SceneCanvas";
import Media from "@/components/fx/Media";
import { STATS, HERO_VIDEO, IMG, COMPANY } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28">
      {/* Video base layer */}
      <div className="absolute inset-0 -z-30">
        <video
          className="size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={IMG.heroPoster}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        {/* Poster fallback (also covers when video blocked) */}
        <Media src={IMG.heroPoster} alt="" fill priority className="-z-10 object-cover" />
      </div>

      {/* 3D blueprint layer over video */}
      <SceneCanvas className="absolute inset-0 -z-20 opacity-70 mix-blend-screen" />

      {/* Cinematic gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/85 via-charcoal/55 to-charcoal" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-transparent to-transparent" />
      <div className="absolute inset-0 -z-10 blueprint-grid opacity-25" aria-hidden />

      <div className="container-px mx-auto w-full max-w-[110rem]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3"
        >
          <span className="flex size-2 animate-pulse rounded-full bg-ember" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-concrete-2">
            Est. {COMPANY.founded} · Yenagoa · Nigeria
          </span>
        </motion.div>

        <SplitReveal
          as="h1"
          immediate
          delay={0.15}
          className="mt-6 max-w-[16ch] text-[clamp(2.8rem,8.5vw,8.5rem)] font-bold"
        >
          We Build Nigeria With Engineering Precision
        </SplitReveal>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-concrete"
        >
          A leading construction, engineering and infrastructure company delivering landmark
          commercial, civil and industrial projects, with uncompromising safety and reliability.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button href="/contact" size="lg" arrow>
            Start a Project
          </Button>
          <Button href="/projects" size="lg" variant="ghost" arrow>
            View Our Work
          </Button>
        </motion.div>
      </div>

      {/* Floating statistics panel */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="container-px mx-auto mt-16 w-full max-w-[110rem]"
      >
        <div className="glass-strong grid grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-3 lg:grid-cols-5">
          {STATS.map((s) => (
            <div key={s.label} className="bg-charcoal/40 p-6 md:p-7">
              <div className="font-display text-3xl font-semibold text-paper md:text-4xl">
                <Counter
                  to={s.value}
                  suffix={s.suffix}
                  decimals={s.value % 1 !== 0 ? 1 : 0}
                  immediate
                  delay={1.4}
                />
              </div>
              <div className="mt-2 text-sm font-medium text-concrete-2">{s.label}</div>
              <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-wider text-steel-2">
                {s.hint}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="mx-auto mt-10 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-concrete-3 md:mt-14"
      >
        <ArrowDown className="size-4 animate-bounce text-ember" />
        Scroll to explore
      </motion.a>
    </section>
  );
}
