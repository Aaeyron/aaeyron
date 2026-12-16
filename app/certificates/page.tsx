import type { Metadata } from "next";
import { certifications } from "@/lib/content";
import { CertificateList } from "@/components/certificates/CertificateCard";
import { Highlight, SectionHeader } from "@/components/ui/primitives";
import HomeLink from "@/components/ui/HomeLink";

export const metadata: Metadata = {
  title: "Certificates",
  alternates: { canonical: "/certificates" },
  description: "Courses and awards Aaron Seth Nagtalon has earned, and the work behind each certificate.",
};

/** /certificates: every certificate in lib/content.ts `certifications`, newest first. */
export default function Certificates() {
  const newestFirst = [...certifications].sort((a, b) => b.dateIso.localeCompare(a.dateIso));
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />
      <SectionHeader as="h1" rule label="Certificates" title={<>What I’ve <Highlight>completed</Highlight>.</>}>
        <p>Courses I’ve finished, awards I’ve earned, and the work behind them.</p>
      </SectionHeader>

      <CertificateList certs={newestFirst} headingLevel="h2" />
    </div>
  );
}
