import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactLinks, navLinks, profile, resumeAriaLabel, resumeUrl } from "@/lib/content";
import { Label, LabelRule } from "../ui/primitives";
import BackgroundBoxes from "./BackgroundBoxes";
import SocialIcons from "./SocialIcons";

export default function SiteFooter() {
  return (
    <footer className="relative isolate overflow-clip border-t border-line bg-chrome">
      <BackgroundBoxes set="footer" />
      <div className="container-x grid-12 gap-y-10 py-12 sm:py-16">
        <div className="col-span-4 sm:col-span-8 lg:col-span-5">
          <p className="h3">{profile.name}</p>
          <p className="mt-2 text-muted">{profile.role}</p>
          <div className="mt-6"><Label>{profile.location}</Label></div>
          <SocialIcons className="mt-8" />
        </div>

        <nav aria-label="Footer" className="col-span-2 sm:col-span-3 lg:col-span-2 lg:col-start-7">
          <LabelRule className="mb-3">Site</LabelRule>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink sm:min-h-9">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 sm:col-span-3 lg:col-span-3">
          <LabelRule className="mb-3">Elsewhere</LabelRule>
          <ul>
            {contactLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  aria-label={l.ariaLabel}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink sm:min-h-9"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={resumeAriaLabel}
                className="group inline-flex min-h-11 items-center gap-1 text-muted transition-colors hover:text-ink sm:min-h-9"
              >
                View résumé
                <ArrowUpRight
                  size={13}
                  aria-hidden
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <nav aria-label="Legal">
          <ul className="flex items-center gap-2">
            <li>
              <Link href="/privacy" className="inline-flex min-h-11 items-center transition-colors hover:text-ink sm:min-h-9">
                Privacy Policy
              </Link>
            </li>
            <li aria-hidden className="text-line-strong">
              ·
            </li>
            <li>
              <Link href="/terms" className="inline-flex min-h-11 items-center transition-colors hover:text-ink sm:min-h-9">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
