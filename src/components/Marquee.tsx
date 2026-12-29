"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillGroups } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const names = skillGroups.flatMap((group) => group.items.map((item) => item.name));
const rows = [names.slice(0, 10), names.slice(10)];

/** 스크롤 속도와 방향에 반응하는 글자 띠. 같은 내용이 Skills에 있으므로 장식으로만 읽힌다 */
export function Marquee() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const loops = gsap.utils
        .toArray<HTMLElement>("[data-marquee]")
        .map((row, i) =>
          gsap.fromTo(
            row,
            { xPercent: i ? -50 : 0 },
            { xPercent: i ? 0 : -50, duration: 46, ease: "none", repeat: -1 },
          ),
        );
      ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => loops.forEach((loop) => loop.paused(!self.isActive)),
        onUpdate: (self) => {
          const push = 1 + Math.min(5, Math.abs(self.getVelocity()) / 350);
          loops.forEach((loop) => {
            gsap.killTweensOf(loop);
            gsap
              .timeline()
              .to(loop, { timeScale: push, duration: 0.2, overwrite: true })
              .to(loop, { timeScale: 1, duration: 1.2 });
          });
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="marquee" aria-hidden>
      {rows.map((row, i) => (
        <div key={i} data-marquee className={i ? "marquee-row marquee-line" : "marquee-row"}>
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee-set">
              {row.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
