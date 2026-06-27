"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProjectCard from "@/components/ui/ProjectCard";
import { PROJECTS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ProjectsExplorer() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    [],
  );
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            data-cursor="hover"
            className={cn(
              "rounded-full border px-5 py-2 text-sm transition-all duration-300",
              active === c
                ? "border-ember bg-ember text-charcoal"
                : "border-concrete/20 text-concrete-2 hover:border-concrete/50 hover:text-paper",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
