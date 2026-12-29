"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { interviews } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/** 읽어 내려가는 만큼 단어가 차례로 밝아진다 */
export function Interview() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-answer]").forEach((answer) => {
        gsap.fromTo(
          answer.children,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            duration: 0.4,
            stagger: 0.12,
            scrollTrigger: { trigger: answer, start: "top 82%", end: "bottom 58%", scrub: 0.4 },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} className="section" aria-labelledby="interview-title">
      <div className="wrap">
        <h2 id="interview-title" className="title" data-rise>
          Interview
        </h2>
        <div className="mt-10 md:mt-20">
          {interviews.map((item) => (
            <article key={item.q} className="qa">
              <h3>{item.q}</h3>
              <p data-answer>
                {item.a.split(" ").map((word, i) => (
                  <span key={i}>{word} </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
