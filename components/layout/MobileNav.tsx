"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Menu, X } from "lucide-react";
import { isActivePath, navLinks, profile } from "@/lib/content";
import { Label } from "../ui/primitives";
import { ContactButtonsCompact } from "../ui/ContactButtons";

/** The menu's list: every page except Home (the "← Home" link in the menu's top-left covers it). */
const menuLinks = navLinks.filter((link) => link.href !== "/");

export default function MobileNav({ pathname }: { pathname: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Play the exit animation (globals.css: dialog[data-closing]) before actually closing.
  // The timeout is a fallback in case animationend never fires.
  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.hasAttribute("data-closing")) return;
    const finish = () => {
      clearTimeout(fallback);
      dialog.removeEventListener("animationend", onEnd);
      dialog.removeAttribute("data-closing");
      dialog.close();
    };
    const onEnd = (e: AnimationEvent) => {
      if (e.target === dialog) finish();
    };
    dialog.addEventListener("animationend", onEnd);
    const fallback = setTimeout(finish, 500);
    dialog.setAttribute("data-closing", "");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="tap inline-flex cursor-pointer items-center justify-center rounded-md text-ink md:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
      >
        <Menu size={20} aria-hidden />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        data-lenis-prevent
        onCancel={(e) => {
          // Escape: animate out instead of closing instantly.
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-[min(24rem,100vw)] max-w-none overflow-y-auto border-l border-line bg-chrome p-0 md:hidden"
      >
        <div className="flex min-h-full flex-col px-[var(--gutter)] pb-8">
          <div className="flex h-16 items-center justify-between">
            {/* Back home: plain text link with a back arrow (nudges left on hover), top-left. */}
            <Link
              href="/"
              onClick={close}
              aria-current={pathname === "/" ? "page" : undefined}
              className="group -ml-1 inline-flex min-h-11 items-center gap-1.5 px-1 text-[0.9375rem] font-medium text-ink"
            >
              <ArrowLeft size={16} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-0.5" />
              Home
            </Link>
            <button
              type="button"
              onClick={close}
              className="tap -mr-2 inline-flex cursor-pointer items-center justify-center rounded-md"
              aria-label="Close menu"
            >
              <X size={20} aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6">
            <ul className="stagger flex flex-col">
              {menuLinks.map((link, i) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.href} className="border-b border-line" style={{ "--i": i } as React.CSSProperties}>
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="flex min-h-16 items-baseline gap-4 py-3"
                    >
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                      <span className={`text-3xl font-semibold leading-none tracking-[-0.03em] ${active ? "text-ink" : "text-muted"}`}>
                        {link.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto pt-8">
            <p className="mb-4">
              <Label index="//">Connect</Label>
            </p>
            <ContactButtonsCompact startIndex={menuLinks.length} />
            <p className="mt-6 flex items-center gap-2 text-sm text-muted">
              <span aria-hidden className="status-dot" />
              {profile.status}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
