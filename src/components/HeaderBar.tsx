"use client";

import { useEffect, useState, type ReactNode } from "react";

/** 첫 화면 사진 위에서는 투명하게, 지나면 유리 배경으로 바뀌는 헤더 */
export function HeaderBar({ children }: { children: ReactNode }) {
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setOverHero(entry.isIntersecting), {
      rootMargin: "-68px 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,color] duration-300 ${
        overHero
          ? "on-dark border-transparent bg-transparent"
          : "border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-xl"
      }`}
    >
      {children}
    </header>
  );
}
