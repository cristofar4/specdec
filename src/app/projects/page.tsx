import type { Metadata } from "next";
import PageHeader from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Section";
import ProjectsExplorer from "@/components/sections/ProjectsExplorer";
import { IMG, HERO_VIDEOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Speckdec's portfolio of landmark commercial, residential, industrial, healthcare and infrastructure projects across Nigeria.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected Work"
        title="A portfolio engineered to endure."
        intro="From record breaking office towers to nation shaping bridges, every Speckdec project is a study in precision, safety and reliability."
        image={IMG.glassTower}
        video={HERO_VIDEOS.city}
      />
      <Section>
        <ProjectsExplorer />
      </Section>
    </>
  );
}
