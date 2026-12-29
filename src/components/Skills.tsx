"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillGroups } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/** 다음 카드가 올라와 앞 카드를 덮고, 덮인 카드는 뒤로 물러난다 */
export function Skills() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add(
      "(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
      () => {
        const slots = gsap.utils.toArray<HTMLElement>("[data-skill]");
        slots.slice(0, -1).forEach((slot, i) => {
          gsap.to(slot.firstElementChild, {
            scale: 0.9 + i * 0.025,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: slots[i + 1],
              start: "top bottom",
              end: "top 130px",
              scrub: true,
            },
          });
        });
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <section id="skills" ref={rootRef} className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="title" data-rise>
          Skills
        </h2>
        <p className="lead" data-rise>
          실무에서 반복적으로 검증한 스택과 역할입니다.
        </p>
        <div className="skill-stack">
          {skillGroups.map((group, i) => (
            <div key={group.title} data-skill className="skill-slot">
              <div className="skill-card">
                <div className="skill-side">
                  <span className="count">
                    <b>{i + 1}</b> / {skillGroups.length}
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <dl>
                  {group.items.map((item) => (
                    <div key={item.name}>
                      <dt>{item.name}</dt>
                      <dd>{item.desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
