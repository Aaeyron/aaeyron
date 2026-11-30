"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenis: Lenis | null = null;

/**
 * Smooth, slightly eased wheel scrolling (Lenis), mounted once in the root layout.
 * - Only on devices with a mouse or trackpad ((hover: hover) and (pointer: fine)). Phones and
 *   tablets never start it: they scroll natively anyway (syncTouch: false), and a running Lenis
 *   would still cost a JavaScript frame on every scroll frame (measured: ~50% → ~36% main-thread
 *   busy while touch-scrolling Home at 4× CPU throttling once it's off).
 * - Keyboard scrolling and scrollbar dragging stay native; Lenis just follows them.
 * - Same-page anchor links scroll smoothly and respect each target's scroll-margin-top
 *   (5rem in globals.css, which clears the sticky header).
 * - Pauses while any <dialog> is open (mobile menu, certificate preview); dialogs carry
 *   data-lenis-prevent so their own content still scrolls natively.
 * - Off entirely when prefers-reduced-motion is set (normal instant scrolling).
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    let dialogObserver: MutationObserver | null = null;

    const start = () => {
      if (lenis || reducedMotion.matches || !finePointer.matches) return;
      const instance = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: true,
        anchors: true,
        stopInertiaOnNavigate: true,
      });
      lenis = instance;

      const syncWithDialogs = () => {
        if (document.querySelector("dialog[open]")) instance.stop();
        else instance.start();
      };
      dialogObserver = new MutationObserver(syncWithDialogs);
      dialogObserver.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    };

    const stop = () => {
      dialogObserver?.disconnect();
      dialogObserver = null;
      lenis?.destroy();
      lenis = null;
    };

    // Re-check when either preference changes (e.g. a tablet docks to a trackpad).
    const onPreferenceChange = () => (reducedMotion.matches || !finePointer.matches ? stop() : start());

    start();
    reducedMotion.addEventListener("change", onPreferenceChange);
    finePointer.addEventListener("change", onPreferenceChange);
    return () => {
      reducedMotion.removeEventListener("change", onPreferenceChange);
      finePointer.removeEventListener("change", onPreferenceChange);
      stop();
    };
  }, []);

  // New page, new content height.
  useEffect(() => {
    lenis?.resize();
  }, [pathname]);

  return null;
}
