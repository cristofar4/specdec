"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import Media from "@/components/fx/Media";

export type GalleryItem = { src: string; caption?: string; tag?: string };

export default function Lightbox({
  items,
  children,
}: {
  items: GalleryItem[];
  /** render-prop: receives an `open(index)` function */
  children: (open: (index: number) => void) => React.ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const open = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);
  const move = useCallback(
    (d: number) => setIndex((p) => (p === null ? p : (p + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, move]);

  const item = index !== null ? items[index] : null;

  return (
    <>
      {children(open)}
      <AnimatePresence>
        {item && (
          <motion.div
            className="fixed inset-0 z-[120] flex flex-col bg-void/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="flex items-center justify-between p-6">
              <span className="font-mono text-sm text-concrete-3">
                {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button
                onClick={close}
                aria-label="Close"
                className="flex size-11 items-center justify-center rounded-full border border-concrete/20 text-paper hover:border-ember hover:text-ember"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-6" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => move(-1)}
                aria-label="Previous"
                className="absolute left-4 z-10 flex size-12 items-center justify-center rounded-full border border-concrete/20 text-paper hover:border-ember hover:text-ember"
              >
                <ArrowLeft className="size-5" />
              </button>

              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="relative h-full w-full max-w-5xl"
              >
                <Media src={item.src} alt={item.caption ?? ""} fill className="object-contain" />
              </motion.div>

              <button
                onClick={() => move(1)}
                aria-label="Next"
                className="absolute right-4 z-10 flex size-12 items-center justify-center rounded-full border border-concrete/20 text-paper hover:border-ember hover:text-ember"
              >
                <ArrowRight className="size-5" />
              </button>
            </div>

            {item.caption && (
              <p className="pb-8 text-center text-sm text-concrete-2">{item.caption}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
