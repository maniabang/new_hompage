"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { careerSpan, experiences } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const hues = ["#3ecfba", "#6f9dff", "#e9a56b", "#b98cf5"];
const slides = experiences.flatMap((exp, company) =>
  exp.projects.map((project) => ({ exp, company, project })),
);
const firstOf = experiences.map((_, company) => slides.findIndex((s) => s.company === company));
const PINNED =
  "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
const ease = gsap.parseEase("power2.inOut");
// 카드가 가운데에 머무는 구간을 늘려, 스크롤을 멈췄을 때 두 장 사이에 걸치지 않게 한다
const settle = (raw: number) => Math.floor(raw) + ease(raw - Math.floor(raw));
const pad = (n: number) => String(n).padStart(2, "0");

/** PC: 아래로 스크롤하면 옆으로 넘어가는 입체 캐러셀. 모바일: 손으로 넘기는 캐러셀 */
export function Work() {
  const rootRef = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const view = viewRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!root || !view || !track || !bar) return;
    const cards = [...track.children] as HTMLElement[];
    const last = cards.length - 1;
    const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const state = { pos: 0 };

    const paint = (flat: boolean) => {
      const near = Math.max(0, Math.min(last, Math.round(state.pos)));
      cards.forEach((card, i) => {
        const inner = card.firstElementChild as HTMLElement;
        const d = Math.max(-1.6, Math.min(1.6, i - state.pos));
        const far = Math.abs(d);
        inner.style.transform = flat
          ? "none"
          : `perspective(1400px) rotateY(${(-d * 16).toFixed(2)}deg) scale(${(1 - far * 0.09).toFixed(4)})`;
        inner.style.opacity = flat ? "1" : (1 - Math.min(1, far) * 0.6).toFixed(3);
      });
      bar.style.transform = `scaleX(${(state.pos + 1) / cards.length})`;
      setActive(near);
    };

    const mm = gsap.matchMedia();
    mm.add(PINNED, () => {
      const draw = () => {
        track.style.transform = `translate3d(${-state.pos * step()}px,0,0)`;
        paint(false);
      };
      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) =>
          gsap.to(state, {
            pos: settle(self.progress * last),
            duration: 0.55,
            ease: "power3.out",
            overwrite: true,
            onUpdate: draw,
          }),
        onRefresh: (self) => {
          gsap.killTweensOf(state);
          state.pos = settle(self.progress * last);
          draw();
        },
      });
      // 키보드로 화면 밖 카드에 들어가면 그 카드가 보이도록 페이지를 옮긴다
      const focus = (event: FocusEvent) => {
        const index = cards.findIndex((card) => card.contains(event.target as Node));
        view.scrollLeft = 0;
        if (index < 0 || Math.abs(index - state.pos) < 0.6) return;
        window.scrollTo({
          top: trigger.start + ((trigger.end - trigger.start) * index) / last,
          behavior: "instant",
        });
      };
      track.addEventListener("focusin", focus);
      return () => {
        track.removeEventListener("focusin", focus);
        gsap.killTweensOf(state);
        track.style.transform = "";
      };
    });
    mm.add(`not all and ${PINNED}`, () => {
      const flat = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let frame = 0;
      const read = () => {
        frame = 0;
        state.pos = Math.max(0, Math.min(last, view.scrollLeft / step()));
        paint(flat);
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(read);
      };
      read();
      view.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      return () => {
        cancelAnimationFrame(frame);
        view.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      };
    });
    return () => mm.revert();
  }, []);

  const go = useCallback((index: number) => {
    const root = rootRef.current;
    const view = viewRef.current;
    const track = trackRef.current;
    if (!root || !view || !track) return;
    const to = Math.max(0, Math.min(slides.length - 1, index));
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";
    if (window.matchMedia(PINNED).matches) {
      const top = root.getBoundingClientRect().top + window.scrollY;
      const length = root.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (length * to) / (slides.length - 1), behavior });
    } else {
      const cards = track.children as HTMLCollectionOf<HTMLElement>;
      view.scrollTo({ left: to * (cards[1].offsetLeft - cards[0].offsetLeft), behavior });
    }
  }, []);

  const company = slides[active].company;

  return (
    <section
      id="work"
      ref={rootRef}
      className="work"
      style={{ "--steps": slides.length - 1 } as React.CSSProperties}
      aria-labelledby="work-title"
    >
      <div className="work-stage">
        <div className="wrap work-head">
          <div>
            <p className="eyebrow">
              {careerSpan.from} — {careerSpan.to}
            </p>
            <h2 id="work-title" className="title">
              Work
            </h2>
          </div>
          <div className="work-tabs" role="group" aria-label="회사별로 이동">
            {experiences.map((exp, i) => (
              <button
                key={exp.company}
                type="button"
                data-cursor="drop"
                aria-pressed={company === i}
                onClick={() => go(firstOf[i])}
              >
                <b>{exp.company}</b>
                <span>{exp.period}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={viewRef} className="work-view" data-work-view>
          <ul ref={trackRef} className="work-track">
            {slides.map(({ exp, company: c, project }, i) => (
              <li key={project.title} className="work-slide">
                <article className="work-card" style={{ "--hue": hues[c] } as React.CSSProperties}>
                  <span className="work-number" aria-hidden>
                    {pad(i + 1)}
                  </span>
                  <p className="work-meta">
                    <b>{exp.company}</b>
                    <span>{exp.period}</span>
                    <span>{exp.role}</span>
                  </p>
                  <div className="mt-auto">
                    <h3>{project.title}</h3>
                    <p className="work-summary">{project.summary}</p>
                    <div className="chips">
                      {project.stack.slice(0, 6).map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                      {project.stack.length > 6 ? (
                        <span className="chip">+{project.stack.length - 6}</span>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      data-cursor="drop"
                      className="btn mt-6"
                      aria-haspopup="dialog"
                      aria-label={`${project.title} 자세히 보기`}
                      onClick={() =>
                        (document.getElementById(`case-${i}`) as HTMLDialogElement).showModal()
                      }
                    >
                      자세히 보기
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className="wrap work-foot">
          <p className="count" aria-hidden>
            <b>{pad(active + 1)}</b> / {pad(slides.length)}
          </p>
          <div className="work-bar" aria-hidden>
            <span ref={barRef} />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="round"
              data-cursor="drop"
              aria-label="이전 프로젝트"
              disabled={active === 0}
              onClick={() => go(active - 1)}
            >
              ←
            </button>
            <button
              type="button"
              className="round"
              data-cursor="drop"
              aria-label="다음 프로젝트"
              disabled={active === slides.length - 1}
              onClick={() => go(active + 1)}
            >
              →
            </button>
          </div>
        </div>
      </div>

      {slides.map(({ exp, company: c, project }, i) => (
        <dialog
          key={project.title}
          id={`case-${i}`}
          className="case"
          style={{ "--hue": hues[c] } as React.CSSProperties}
          aria-labelledby={`case-title-${i}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <div className="case-body">
            <form method="dialog" className="case-close">
              <button className="round" aria-label="닫기">
                ✕
              </button>
            </form>
            <p className="work-meta">
              <b>{exp.company}</b>
              <span>{exp.period}</span>
              <span>{exp.role}</span>
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">{exp.focus}</p>
            <h3 id={`case-title-${i}`}>{project.title}</h3>
            <p className="case-summary">{project.summary}</p>
            <div className="chips">
              {project.stack.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
            <ol>
              {project.achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            {project.note ? <p className="text-sm text-[var(--muted)]">{project.note}</p> : null}
            {project.link ? (
              <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="btn mt-6">
                {project.link.label} ↗
              </a>
            ) : null}
          </div>
        </dialog>
      ))}
    </section>
  );
}
