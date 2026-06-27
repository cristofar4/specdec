"use client";

import Lightbox from "@/components/fx/Lightbox";
import Media from "@/components/fx/Media";

export default function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const items = images.map((src, i) => ({ src, caption: `${title}, view ${i + 1}` }));
  return (
    <Lightbox items={items}>
      {(open) => (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((it, i) => (
            <button
              key={i}
              onClick={() => open(i)}
              data-cursor="hover"
              className={`group relative overflow-hidden rounded-3xl border border-concrete/10 ${
                i === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
              }`}
            >
              <Media src={it.src} alt={it.caption} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/20" />
            </button>
          ))}
        </div>
      )}
    </Lightbox>
  );
}
