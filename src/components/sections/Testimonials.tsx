"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Marquee from "@/components/fx/Marquee";
import { TESTIMONIALS, PARTNERS } from "@/lib/data";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((p) => (p + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <Section className="border-t border-concrete/10">
      <SectionHeading
        eyebrow="Client Success"
        title={
          <>
            Trusted by those who <span className="text-gradient-steel">build big</span>
          </>
        }
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div className="relative min-h-[300px]">
          <Quote className="size-12 text-ember/30" />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <p className="font-display text-2xl leading-snug text-paper md:text-4xl">
                “{t.quote}”
              </p>
              <footer className="mt-8">
                <div className="text-lg font-medium text-paper">{t.name}</div>
                <div className="text-sm text-steel-2">{t.role}</div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-10 flex items-center gap-3">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              data-cursor="hover"
              className="flex size-12 items-center justify-center rounded-full border border-concrete/20 transition-colors hover:border-ember hover:text-ember"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              data-cursor="hover"
              className="flex size-12 items-center justify-center rounded-full border border-concrete/20 transition-colors hover:border-ember hover:text-ember"
            >
              <ArrowRight className="size-5" />
            </button>
            <span className="ml-3 font-mono text-sm text-concrete-3">
              {String(i + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.name}
              onClick={() => setI(idx)}
              data-cursor="hover"
              className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                idx === i
                  ? "border-ember/50 bg-charcoal-2"
                  : "border-concrete/10 bg-charcoal-2/40 hover:border-concrete/30"
              }`}
            >
              <div className="text-sm font-medium text-paper">{item.name}</div>
              <div className="mt-1 text-xs text-concrete-3">{item.role}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <p className="text-center font-mono text-xs uppercase tracking-[0.3em] text-concrete-3">
          Partnering with leading organisations
        </p>
        <div className="mt-8">
          <Marquee speed={32}>
            {PARTNERS.map((p) => (
              <span
                key={p}
                className="font-display text-2xl font-semibold tracking-tight text-concrete-3/60 transition-colors hover:text-paper"
              >
                {p}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </Section>
  );
}
