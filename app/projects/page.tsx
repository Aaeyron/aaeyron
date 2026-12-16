import type { Metadata } from "next";
import { selectedProjects } from "@/lib/content";
import SelectedProjectCard from "@/components/projects/SelectedProjectCard";
import { Highlight, SectionHeader } from "@/components/ui/primitives";
import HomeLink from "@/components/ui/HomeLink";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  description:
    "TactileLens, the capstone project Aaron Seth Nagtalon built in 2026: an Android app that turns printed English text and algebra into UEB and Nemeth Braille.",
};

export default function Projects() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />
      <SectionHeader
        as="h1"
        index="01"
        label="Projects"
        title={<>What I’ve <Highlight>built</Highlight> this year.</>}
      >
        <p>My capstone project.</p>
      </SectionHeader>

      <ul className={`grid gap-8 ${selectedProjects.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : ""}`}>
        {selectedProjects.map((p, i) => (
          <li key={p.slug} className="flex" data-reveal>
            <SelectedProjectCard project={p} index={i} total={selectedProjects.length} wide={selectedProjects.length === 1} />
          </li>
        ))}
      </ul>
    </div>
  );
}
