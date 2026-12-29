"use client";

import { useEffect, useRef } from "react";
import { navItems } from "@/data/nav";
import { site } from "@/data/portfolio";
import { Visitors } from "@/components/Visitors";

export function Header() {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const root = document.documentElement;
      const length = root.scrollHeight - window.innerHeight;
      if (barRef.current)
        barRef.current.style.transform = `scaleX(${length > 0 ? window.scrollY / length : 0})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header className="header">
      <span ref={barRef} className="header-progress" aria-hidden />
      <div className="wrap flex h-full items-center">
        <a href="#top" className="text-[15px] font-bold">
          {site.mark}
        </a>
        <Visitors />
        <nav className="ml-auto hidden items-center gap-9 md:flex" aria-label="주요 메뉴">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="header-link">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
