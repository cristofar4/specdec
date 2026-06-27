import type { Metadata } from "next";
import PageHeader from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Section";
import MasonryGallery from "@/components/sections/MasonryGallery";
import { IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Site photography, drone imagery and construction progress from Speckdec's projects across Nigeria.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="From foundations to finishing touches."
        intro="A visual record of our craft, drone photography, site progress and the engineering detail behind every Speckdec build."
        image={IMG.crane}
        video={HERO_VIDEOS.drone}
      />
      <Section>
        <MasonryGallery />
      </Section>
    </>
  );
}
