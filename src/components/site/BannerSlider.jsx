"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Img from "@/components/site/Img";

// Home page banners. Nothing moves on its own: the visitor uses the arrows or dots.
// All slides share one grid cell, so the section keeps the height of the tallest and the page never jumps.
// PDF banners open in a new tab and are not prefetched as pages.
const ext = (href) => (href.endsWith(".pdf") ? { target: "_blank", rel: "noopener", prefetch: false } : {});

export default function BannerSlider({ slides }) {
  const [cur, setCur] = useState(0);
  const n = slides.length;
  const go = (i) => setCur((i + n) % n);

  return (
    <section className="sec sec--mist pg-home" aria-roledescription="carousel" aria-label="Highlights">
      <div className="wrap">
        <div className="bs-stage" aria-live="polite">
          {slides.map((s, i) => (
            <div key={s.img} className={`bs-slide${i === cur ? " is-on" : ""}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>
              <Link className="pg-home-art" href={s.href} {...ext(s.href)}><Img src={s.img} alt={s.alt} sizes="(max-width: 880px) 100vw, 600px" priority={i === 0} /></Link>
              <div className="pg-home-copy">
                <span className="eyebrow">{s.eyebrow}</span>
                <h2>{s.title}</h2>
                <p className="big">{s.lead}</p>
                <p>{s.text}</p>
                <div className="pg-home-actions"><Link className="btn btn--red" href={s.href} {...ext(s.href)}>{s.action}</Link></div>
              </div>
            </div>
          ))}
        </div>
        <div className="bs-nav">
          <button type="button" onClick={() => go(cur - 1)} aria-label="Previous banner"><ChevronLeft size={22} aria-hidden="true" /></button>
          <div className="bs-dots">
            {slides.map((s, i) => <button type="button" key={s.img} onClick={() => go(i)} aria-label={`Banner ${i + 1}: ${s.title}`} aria-current={i === cur ? "true" : undefined} />)}
          </div>
          <button type="button" onClick={() => go(cur + 1)} aria-label="Next banner"><ChevronRight size={22} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
