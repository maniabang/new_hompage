"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/nav";

export function MobileTabBar() {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const ids = ["top", ...navItems.map((n) => n.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    // 화면 위쪽 40% 선을 지난 마지막 섹션이 현재 위치, 페이지 끝이면 마지막 섹션
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 4;
      const line = window.innerHeight * 0.4;
      const passed = elements.filter((el) => el.getBoundingClientRect().top <= line);
      const current = atEnd ? elements[elements.length - 1] : passed[passed.length - 1];
      if (current) setActive(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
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
    <nav
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
      aria-label="모바일 하단 내비게이션"
    >
      <div className="pointer-events-auto mx-auto flex max-w-md items-stretch gap-1 rounded-[28px] border border-[var(--line)] bg-[rgba(22,25,30,0.72)] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-[28px] saturate-[1.45] [-webkit-backdrop-filter:blur(28px)_saturate(1.45)]">
        <a
          href="#top"
          data-cursor="drop"
          aria-current={active === "top" ? "page" : undefined}
          className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-3xl px-1 py-2 text-[11px] font-bold tracking-wide transition ${
            active === "top"
              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
              : "text-[var(--muted)] hover:text-[var(--text)]"
          }`}
          aria-label="Home"
        >
          <HomeIcon />
          <span>Home</span>
        </a>
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.href}
              href={item.href}
              data-cursor="drop"
              aria-current={isActive ? "page" : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-3xl px-1 py-2 text-[11px] font-bold tracking-wide transition ${
                isActive
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              <NavIcon name={item.id} active={isActive} />
              <span className="truncate">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.8]" aria-hidden>
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  );
}

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const stroke = active ? 2 : 1.8;
  if (name === "skills") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={stroke} aria-hidden>
        <path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3Z" />
        <path d="M12 12 4.5 7.5M12 12l7.5-4.5M12 12v9" />
      </svg>
    );
  }
  if (name === "work") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={stroke} aria-hidden>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    );
  }
  if (name === "projects") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={stroke} aria-hidden>
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <rect x="13" y="13" width="8" height="8" rx="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={stroke} aria-hidden>
      <path d="M4 6h16M4 12h10M4 18h14" />
    </svg>
  );
}
