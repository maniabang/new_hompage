"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const HOLD = 2.6;

/** 앱 화면이 입체로 도는 캐러셀. 자동 넘김, 끌어 넘기기, 버튼을 모두 지원한다 */
export function PhoneCarousel({ images, title }: { images: readonly string[]; title: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const turnRef = useRef<(by: number) => void>(() => {});
  const playRef = useRef<(on: boolean) => void>(() => {});
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const count = images.length;

  useEffect(() => {
    const root = rootRef.current;
    const stage = root?.querySelector<HTMLElement>("[data-stage]");
    if (!root || !stage) return;
    const phones = [...stage.children] as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let target = 0;
    let wanted = !reduced;
    let seen = false;
    let hover = false;
    let drag: { x: number; from: number; id: number } | null = null;

    const paint = () => {
      phones.forEach((phone, i) => {
        // 가운데(0)에서 얼마나 떨어졌는지, 끝과 처음이 이어지도록 감는다
        const d = gsap.utils.wrap(-count / 2, count / 2, i - state.pos);
        const far = Math.abs(d);
        phone.style.transform = `translate3d(${(d * 66).toFixed(2)}%,0,${(-far * 190).toFixed(1)}px) rotateY(${(-d * 27).toFixed(2)}deg)`;
        phone.style.opacity = Math.max(0, far <= 1 ? 1 - far * 0.45 : 0.55 * (2 - far)).toFixed(3);
        phone.style.zIndex = String(10 - Math.round(far * 4));
      });
    };
    const timer = gsap.delayedCall(HOLD, () => turn(1)).pause();
    const sync = () => {
      if (wanted && seen && !hover && !drag) timer.restart(true);
      else timer.pause();
    };
    const settle = (to: number, seconds = 0.9) => {
      target = to;
      setIndex(gsap.utils.wrap(0, count, to));
      gsap.to(state, {
        pos: to,
        duration: reduced ? 0 : seconds,
        ease: "expo.out",
        overwrite: true,
        onUpdate: paint,
        onComplete: paint,
      });
      sync();
    };
    const turn = (by: number) => settle(target + by);
    turnRef.current = turn;
    playRef.current = (on) => {
      wanted = on;
      sync();
    };

    const down = (e: PointerEvent) => {
      if (e.button) return;
      drag = { x: e.clientX, from: state.pos, id: e.pointerId };
      gsap.killTweensOf(state);
      stage.setPointerCapture(e.pointerId);
      sync();
    };
    const move = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      state.pos = drag.from - (e.clientX - drag.x) / (phones[0].offsetWidth * 0.8);
      paint();
    };
    const up = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      const by = (drag.x - e.clientX) / (phones[0].offsetWidth * 0.8);
      const from = drag.from;
      drag = null;
      settle(Math.abs(by) > 0.12 ? Math.round(from + by + Math.sign(by) * 0.36) : Math.round(from), 0.7);
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hover = true;
      sync();
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hover = false;
      sync();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );

    paint();
    observer.observe(root);
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    root.addEventListener("pointerenter", enter);
    root.addEventListener("pointerleave", leave);
    return () => {
      timer.kill();
      gsap.killTweensOf(state);
      observer.disconnect();
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointerleave", leave);
    };
  }, [count]);

  return (
    <div ref={rootRef} className="phones" role="group" aria-label={`${title} 화면`}>
      <div data-stage className="phones-stage">
        {images.map((src, i) => (
          <div key={src} className="phone">
            <Image
              src={src}
              alt={i === index ? `${title} 화면 ${i + 1}` : ""}
              fill
              draggable={false}
              className="object-cover object-top"
              sizes="(min-width: 900px) 290px, 220px"
            />
          </div>
        ))}
      </div>
      <div className="phones-bar">
        <button type="button" className="round" data-cursor="drop" aria-label="이전 화면" onClick={() => turnRef.current(-1)}>
          ←
        </button>
        <p className="count">
          <b>{index + 1}</b> / {count}
        </p>
        <button type="button" className="round" data-cursor="drop" aria-label="다음 화면" onClick={() => turnRef.current(1)}>
          →
        </button>
        <button
          type="button"
          className="round motion-reduce:hidden"
          data-cursor="drop"
          aria-label={playing ? "자동 넘김 멈추기" : "자동 넘김 시작"}
          onClick={() => {
            playRef.current(!playing);
            setPlaying(!playing);
          }}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
            <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
          </svg>
        </button>
      </div>
    </div>
  );
}
