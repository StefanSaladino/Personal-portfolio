/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

/** Shared editorial primitives. Project chapters may supply their own composition. */
export function CaseSection({ id, className, labelledBy, children }: { id?: string; className: string; labelledBy: string; children: ReactNode }) {
  return <section id={id} className={className} aria-labelledby={labelledBy} tabIndex={id ? -1 : undefined}>{children}</section>;
}

export function ChapterHeading({ id, label, title }: { id: string; label: string; title: string }) {
  return <div className="case-chapter-heading"><p className="section-index">{label}</p><h2 id={id}>{title}</h2></div>;
}

const intrinsic: Record<string, readonly [number, number]> = {
  "/projects/home-run-derby-dashboard.png": [1900, 951],
  "/projects/collaborative-pwa-private-blurred.png": [1013, 2048],
  "/projects/top-set-active-workout.jpeg": [1007, 2047],
};

export function CaseMedia({ src, alt, caption, orientation }: { src: string; alt: string; caption?: string; orientation: "landscape" | "portrait" }) {
  const dimensions = intrinsic[src];
  return <CaseSection id="interface" className={`case-media case-media-${orientation}`} labelledBy="interface-heading">
    <h2 id="interface-heading" className="section-index">Product interface</h2>
    <figure>
      <div className="case-media-frame">
        <img src={src} alt={alt} width={dimensions?.[0]} height={dimensions?.[1]} loading="lazy" decoding="async" />
      </div>
      <figcaption><span>Original product capture</span>{caption && <strong>{caption}</strong>}</figcaption>
    </figure>
  </CaseSection>;
}

export function CaseNarrative({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <article><div><p>{label}</p><h3>{title}</h3></div><p>{children}</p></article>;
}
