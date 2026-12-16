import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { textLink } from "./Article";

/**
 * "← Home": back to the home page, at the top-left of each main page (Experience, Projects,
 * Stack, Certificates, Contact), since the navbar has no Home item. Same text-link style as the
 * detail pages' "← Back to …" links: ink text, the arrow nudges left on hover, 44px tap height.
 * Spacing: the page starts --section-header-gap above it; --block-gap below it gives it room
 * before the page header.
 */
export default function HomeLink() {
  return (
    <div className="enter mb-[var(--block-gap)]">
      <Link href="/" className={`${textLink} -ml-1 px-1`}>
        <ArrowLeft size={16} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-0.5" />
        Home
      </Link>
    </div>
  );
}
