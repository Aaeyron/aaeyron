import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile, siteUrl } from "@/lib/content";
import { themeScript } from "@/lib/theme-script";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
import RevealRoot from "./components/ui/RevealRoot";
import BackgroundBoxes from "./components/layout/BackgroundBoxes";
import SmoothScroll from "./components/layout/SmoothScroll";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const description =
  "Aaron Seth Nagtalon is an aspiring software and AI/ML engineer in Davao City, Philippines, building web apps end to end. Open to opportunities and collaborations.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} (Aaeyron) - ${profile.role}`,
    template: `%s — ${profile.shortName}`,
  },
  description,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description,
    locale: "en_PH",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#efede5" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0e" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed left-4 top-3 z-50 -translate-y-20 rounded-none bg-ink px-4 py-3 font-medium text-bg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        {/* relative + isolate: anchors the background squares (BackgroundBoxes) and keeps them above
            the faded background but behind all content; overflow-x-clip trims the ones that bleed
            off the screen edge (clip, not hidden, so sticky elements keep working). */}
        <main id="main" tabIndex={-1} className="relative isolate flex-1 overflow-x-clip outline-none">
          <BackgroundBoxes />
          {children}
        </main>
        <SiteFooter />
        <RevealRoot />
        <SmoothScroll />
      </body>
    </html>
  );
}
