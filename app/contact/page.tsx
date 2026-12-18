import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import WhatsAppCard from "@/components/contact/WhatsAppCard";
import ContactButtons from "@/components/ui/ContactButtons";
import { Highlight, LabelRule, SectionHeader } from "@/components/ui/primitives";
import HomeLink from "@/components/ui/HomeLink";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description: "Get in touch with Aaron Seth Nagtalon about opportunities, collaborations and projects.",
};

// The rest of this page (location, phone, secondary socials) is built in Phase 4.
export default function Contact() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />
      <SectionHeader as="h1" index="01" label="Contact" title={<>Let’s <Highlight>talk</Highlight>.</>}>
        <p>
          Have a project, opportunity, or idea you want to discuss? Send me a message and tell me what you’re working on.
        </p>
      </SectionHeader>

      {/* Form (wider) + WhatsApp side by side from 1024px, stacked below. Each has its own heading. */}
      <div className="grid gap-x-16 gap-y-[var(--section-pad)] lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-start">
        <ContactForm />
        <WhatsAppCard />
      </div>
      <section aria-labelledby="reach-directly" className="mt-[var(--section-pad)]">
        <div data-reveal>
          <LabelRule as="h2" id="reach-directly" size="lg">
            Or reach me directly
          </LabelRule>
        </div>
        {/* Same buttons as the home page contact section; each reveals on its own. */}
        <ContactButtons className="mt-8" />
      </section>
    </div>
  );
}
