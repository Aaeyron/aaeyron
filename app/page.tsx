import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { certifications, selectedProjects } from "@/lib/content";
import BackgroundBoxes from "./components/layout/BackgroundBoxes";
import Hero from "./components/home/Hero";
import TechStack from "./components/home/TechStack";
import GitHubContributions from "./components/home/GitHubContributions";
import ContactBlock from "./components/home/ContactBlock";
import SelectedProjectCard from "./components/projects/SelectedProjectCard";
import { CertificateList } from "./components/certificates/CertificateCard";
import { Highlight, SectionHeader } from "./components/ui/primitives";

// Re-render hourly so the internship "incoming" → "currently" switch also reaches the HTML.
export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink"
    >
      {children}
      <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function Home() {
  return (
    <>
      {/* More background squares on the home page, on top of the set every page gets. */}
      <BackgroundBoxes set="home" />
      <Hero />

      <section id="work" aria-labelledby="work-title" className="section border-t border-line">
        <div className="container-x">
          <SectionHeader
            id="work-title"
            index="01"
            label="Projects"
            title={<>What I’m <Highlight>building</Highlight> this year.</>}
            action={<MoreLink href="/projects">All projects</MoreLink>}
          >
            <p>My capstone project, still in progress.</p>
          </SectionHeader>

          <ul className={`grid gap-8 ${selectedProjects.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : ""}`}>
            {selectedProjects.map((p, i) => (
              <li key={p.slug} className="flex" data-reveal>
                <SelectedProjectCard project={p} index={i} total={selectedProjects.length} wide={selectedProjects.length === 1} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TechStack />

      <section id="certifications" aria-labelledby="certs-title" className="section border-t border-line">
        <div className="container-x">
          <SectionHeader
            id="certs-title"
            index="03"
            label="Certifications"
            title={<>Skills, <Highlight>certified</Highlight>.</>}
            action={<MoreLink href="/certificates">View all certificates</MoreLink>}
          >
            <p>Courses I’ve completed.</p>
          </SectionHeader>
          <CertificateList certs={certifications.filter((c) => !c.certificatesPageOnly)} />
        </div>
      </section>

      <GitHubContributions />
      <ContactBlock />
    </>
  );
}
