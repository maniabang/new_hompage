"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/** 스크롤하면 전체 화면 사진이 둥근 카드로 줄어들고 글자가 위로 빠진다 */
export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from("[data-hero='photo']", { scale: 1.25, autoAlpha: 0, duration: 1.8 })
        .from("[data-hero='letter']", { yPercent: 115, duration: 1.3, stagger: 0.06 }, 0.15)
        .from("[data-hero='rise']", { y: 34, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 0.55);

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 },
        })
        .fromTo(
          "[data-hero='frame']",
          { clipPath: "inset(0% 0% 0% 0% round 0px)" },
          { clipPath: "inset(12% 9% 12% 9% round 36px)", duration: 1 },
          0,
        )
        .fromTo("[data-hero='zoom']", { scale: 1.02 }, { scale: 1.22, duration: 1 }, 0)
        .to("[data-hero='title']", { yPercent: -70, duration: 1 }, 0)
        .to("[data-hero='side']", { y: -130, autoAlpha: 0, duration: 0.55 }, 0)
        .to("[data-hero='title']", { autoAlpha: 0, duration: 0.4 }, 0.6);
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} className="hero" aria-label="소개">
      <div className="hero-stage">
        <div className="hero-frame" data-hero="frame">
          <div className="absolute inset-0" data-hero="photo">
            <div className="absolute inset-0" data-hero="zoom">
              <Image
                src="/images/IMG_1505.JPG"
                alt=""
                fill
                preload
                className="object-cover object-[60%_50%] opacity-40 saturate-[0.7] md:object-[50%_54%]"
                sizes="100vw"
              />
            </div>
          </div>
          <div className="hero-shade absolute inset-0" />
        </div>

        <div className="wrap hero-body">
          <h1 className="hero-title" data-hero="title" aria-label={site.headline.join(" ")}>
            {site.headline.map((line) => (
              <span key={line} className="block" aria-hidden>
                {[...line].map((letter, i) => (
                  <span key={i} className="hero-mask">
                    <span data-hero="letter" className="inline-block whitespace-pre">
                      {letter}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div data-hero="side" className="hero-side">
            <p data-hero="rise" className="eyebrow">
              {site.role}
            </p>
            <p data-hero="rise" className="hero-desc">
              {site.description}
            </p>
            <div data-hero="rise" className="mt-7 flex gap-3">
              <a href="#work" className="btn btn-solid">
                경력 보기
              </a>
              <a href="#contact" className="btn">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
