"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { brand } from "@/lib/content";
import { homeCopy } from "@/lib/home-content";
import { useLocale } from "@/components/site-provider";
import { useScene } from "@/components/motion/use-scene";
import { MistCanvas, mistState } from "./mist-canvas";

export function Hero() {
  const { locale } = useLocale();
  const copy = homeCopy[locale].hero;
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ gsap, scope }) => {
    const trigger = { trigger: scope, start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero-image-layer", { yPercent: 10, scale: 1.07, ease: "none", scrollTrigger: trigger });
    gsap.to(".hero-copy", { yPercent: -10, opacity: 0, ease: "none", scrollTrigger: { ...trigger, start: "18% top" } });
    gsap.to(".hero-wash", { opacity: 1, ease: "none", scrollTrigger: { ...trigger, start: "30% top" } });
    gsap.to(mistState, { cover: 1, ease: "none", scrollTrigger: trigger });
  });

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden={false}>
        <video className="hero-video" muted loop playsInline preload="metadata" aria-hidden="true" />
        <div className="hero-image-layer">
          <div className="hero-image-settle">
            <Image src="/images/lumea-stone-still-life.webp" alt={copy.alt} fill priority quality={80} sizes="(max-width: 819px) 380vw, 116vw" className="hero-image" />
          </div>
        </div>
        <div className="hero-light" aria-hidden="true" />
        <MistCanvas className="hero-mist" />
        <div className="hero-wash" aria-hidden="true" />
      </div>

      <div className="hero-copy">
        <p className="hero-status"><span>{copy.status}</span></p>
        <div className="hero-heading">
          <h1 id="hero-title" className="hero-title" aria-label={brand.name}>
            <span className="mask" aria-hidden="true"><span className="mask-inner">CLOUDS</span></span>{" "}
            <span className="mask hero-title-second" aria-hidden="true"><span className="mask-inner">IN HEAVEN</span></span>
          </h1>
          <p className="hero-tagline"><span className="mask"><span className="mask-inner">{brand.tagline[locale]}</span></span></p>
        </div>
        <div className="hero-actions">
          <Link href="/fragrances" className="button button-ink">{copy.cta}</Link>
          <span className="hero-meaning" lang="vi">{copy.meaning}</span>
        </div>
      </div>

      <a className="hero-scroll" href="#philosophy" aria-label={copy.scroll}>
        <span>{copy.scroll}</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
