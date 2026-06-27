"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Lightbox from "@/components/fx/Lightbox";
import Media from "@/components/fx/Media";
import { GALLERY } from "@/lib/data";
import { cn } from "@/lib/utils";

const TAGS = ["All", ...Array.from(new Set(GALLERY.map((g) => g.tag)))];

export default function MasonryGallery() {
  const [tag, setTag] = useState("All");
  const items = tag === "All" ? GALLERY : GALLERY.filter((g) => g.tag === tag);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {TAGS.map((t) => (
          <button
            key={t}
            onClick={() => setTag(t!)}
            data-cursor="hover"
            className={cn(
              "rounded-full border px-5 py-2 text-sm transition-all duration-300",
              tag === t
                ? "border-ember bg-ember text-charcoal"
                : "border-concrete/20 text-concrete-2 hover:border-concrete/50 hover:text-paper",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <Lightbox items={items}>
        {(open) => (
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {items.map((g, i) => (
              <motion.button
                key={`${g.src}-${i}`}
                onClick={() => open(i)}
                data-cursor="hover"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-2xl border border-concrete/10",
                  i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]",
                )}
              >
                <Media src={g.src} alt={g.caption} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-sm text-paper">{g.caption}</span>
                  <span className="rounded-full bg-ember px-2 py-0.5 text-[0.65rem] font-medium text-charcoal">{g.tag}</span>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </Lightbox>
    </div>
  );
}
