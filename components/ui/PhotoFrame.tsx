import Image, { type StaticImageData } from "next/image";
import { CornerMarks, FrameBorderDraw } from "./primitives";

/**
 * Shared frame for profile photos (home hero, 05 Focus, Experience): an outer 1px frame with
 * a hard card shadow and 12px padding, a fine diagonal hairline texture showing in that ring,
 * corner marks, a "FIG." annotation on the top border, the photo in its own 1px border, and
 * a caption bar (label · hairline · ink marker).
 */
export default function PhotoFrame({
  src,
  alt,
  sizes,
  label,
  fig,
  priority = false,
  aspect = "aspect-[4/5]",
  position = "object-[50%_35%]",
  className = "",
}: {
  src: string | StaticImageData;
  alt: string;
  sizes: string;
  label: string;
  /** Technical-drawing annotation on the top border, e.g. "FIG. 01". */
  fig?: string;
  priority?: boolean;
  /** Tailwind aspect-ratio class for the photo. */
  aspect?: string;
  /** Tailwind object-position class (keeps the face in frame when cropped). */
  position?: string;
  className?: string;
}) {
  return (
    <figure className={`group relative ${className}`}>
      <CornerMarks />
      <div className="frame-reveal field-frame card relative border border-line bg-bg p-3 transition-colors duration-200 hover:border-line-strong">
        <FrameBorderDraw />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,var(--lines)_0_1px,transparent_1px_6px)]"
        />
        {fig && (
          <span aria-hidden className="annot right-4 top-0 -translate-y-1/2">
            {fig}
          </span>
        )}

        <div className={`relative ${aspect} overflow-hidden border border-[var(--field-line)] bg-surface`}>
          {/* Subtle placeholder grid & crosshair visible briefly as the shutter unveils the photo. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--lines)_1px,transparent_1px),linear-gradient(to_bottom,var(--lines)_1px,transparent_1px)] bg-[size:20px_20px] opacity-60"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 bg-line-strong opacity-60"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-6 w-px -translate-x-1/2 -translate-y-1/2 bg-line-strong opacity-60"
          />

          <div className="img-reveal relative h-full w-full overflow-hidden">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              placeholder={typeof src === "string" ? "empty" : "blur"}
              className={`object-cover ${position}`}
            />
          </div>
          <span aria-hidden className="img-scan" />
        </div>

        <figcaption className="relative mt-3 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
          <span>{label}</span>
          <span aria-hidden className="h-px flex-1 bg-line" />
          <span aria-hidden className="size-1.5 bg-ink" />
        </figcaption>
      </div>
    </figure>
  );
}
