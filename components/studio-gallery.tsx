"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type GalleryKind = "architecture";

const galleries: Record<GalleryKind, { label: string; heading: React.ReactNode; image: string; slides: { title: string; text: string; meta: string; image?: string }[] }> = {
  architecture: {
    label: "NATURE-LED DESIGN / VISUAL STUDIES",
    heading: <>Spaces shaped by<br/><em>nature and light.</em></>,
    image: "/images/architecture-gallery-triptych.png",
    slides: [
      { title: "Earth meets landscape.", text: "Sculptural earth forms sit quietly within the natural lines of the hillside.", meta: "01 / EARTHEN HOME" },
      { title: "A courtyard for light.", text: "Stone, shade and planted water shape a calm centre for daily life.", meta: "02 / LIVING COURTYARD" },
      { title: "A softer indoor-outdoor edge.", text: "Warm natural finishes and framed garden views bring the outdoors close.", meta: "03 / EARTHY INTERIOR" },
    ],
  },
};

export function StudioGallery({ kind }: { kind: GalleryKind }) {
  const gallery = galleries[kind];
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const previous = () => setIndex((current) => (current + gallery.slides.length - 1) % gallery.slides.length);
  const next = () => setIndex((current) => (current + 1) % gallery.slides.length);
  const slide = gallery.slides[index];

  return <section className={`studio-gallery studio-gallery-${kind}`} aria-label={`${kind} visual gallery`}>
    <div className="studio-gallery-heading"><div><span className="eyebrow">{gallery.label}</span><h2>{gallery.heading}</h2></div><p>Explore natural materials, crafted spaces and quiet connections with the landscape.</p></div>
    <div className="studio-gallery-stage" onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => { const start = touchStart.current; const end = event.changedTouches[0]?.clientX; if (start !== null && end !== undefined && Math.abs(end - start) > 45) (end < start ? next : previous)(); touchStart.current = null; }}>
      <div className="studio-gallery-card" aria-live="polite">
        <div className="studio-gallery-image" role="img" aria-label={`${slide.title} ${slide.text}`} style={{ backgroundImage: `url("${slide.image || gallery.image}")`, backgroundPosition: slide.image ? "center" : `${index * 50}% center`, backgroundSize: slide.image ? "cover" : "300% auto" }}>
          <span className="studio-gallery-image-chip">G / E&nbsp;&nbsp; STUDIO STUDY</span>
          <span className="studio-gallery-meta">{slide.meta}</span>
        </div>
        <div className="studio-gallery-copy"><span className="eyebrow">FRAME 0{index + 1} / 0{gallery.slides.length}</span><h3>{slide.title}</h3><p>{slide.text}</p></div>
      </div>
      <button className="studio-gallery-arrow studio-gallery-prev" type="button" onClick={previous} aria-label="Previous gallery image"><ArrowLeft size={19}/></button>
      <button className="studio-gallery-arrow studio-gallery-next" type="button" onClick={next} aria-label="Next gallery image"><ArrowRight size={19}/></button>
    </div>
    <div className="studio-gallery-controls"><span className="studio-gallery-count">0{index + 1}<i>/</i>0{gallery.slides.length}</span><div className="studio-gallery-dots" role="group" aria-label="Choose gallery image">{gallery.slides.map((item, dotIndex) => <button type="button" key={item.meta} onClick={() => setIndex(dotIndex)} aria-label={`Show image ${dotIndex + 1}: ${item.title}`} aria-current={dotIndex === index ? "true" : undefined}><span/></button>)}</div><span className="studio-gallery-hint">SWIPE OR USE ARROWS</span></div>
  </section>;
}
