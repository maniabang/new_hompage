"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const lines = ["협업·포지션 제안은", "언제든 환영합니다."];

export function Contact() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-line]", {
        yPercent: 110,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: { trigger: root, start: "top 80%", end: "top 25%", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="contact" ref={rootRef} className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="eyebrow">
          Contact
        </h2>
        <p className="contact-line">
          {lines.map((line) => (
            <span key={line} className="hero-mask block">
              <span data-line className="block">
                {line}{" "}
              </span>
            </span>
          ))}
        </p>
        <a
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="drop"
          className="btn btn-solid btn-large"
        >
          GitHub에서 보기 ↗
        </a>
        <p className="mt-24 text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </section>
  );
}
