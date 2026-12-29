"use client";

import { useEffect, useRef, useState } from "react";
import type { VisitDay } from "@/lib/visits";

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
const weekday = (date: string) => weekdays[new Date(date).getUTCDay()];

/** 상단 바의 오늘 방문자 수. 누르면 7일 그래프가 떠오른다 */
export function Visitors() {
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [days, setDays] = useState<VisitDay[] | null>(null);
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(6);

  useEffect(() => {
    const abort = new AbortController();
    fetch("/api/visits", { signal: abort.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { days: VisitDay[] | null } | null) => setDays(body?.days ?? null))
      .catch(() => {});
    return () => abort.abort();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!days) return null;

  const max = Math.max(1, ...days.map((day) => day.visitors ?? 0));
  const day = days[picked];

  return (
    <div ref={rootRef} className="visitors">
      <button
        ref={buttonRef}
        type="button"
        className="visitors-pill"
        aria-expanded={open}
        aria-controls="visitors-panel"
        onClick={() => {
          setPicked(6);
          setOpen(!open);
        }}
      >
        <span className="visitors-dot" aria-hidden />
        오늘 방문 <b>{(days[6].visitors ?? 0).toLocaleString("ko-KR")}</b>
      </button>

      <div id="visitors-panel" className="visitors-panel" data-open={open} inert={!open}>
        <p className="text-sm text-[var(--soft)]">
          {picked === 6 ? "오늘" : `${Number(day.date.slice(5, 7))}월 ${Number(day.date.slice(8))}일`}{" "}
          방문자
        </p>
        <p className="mt-1 flex items-baseline justify-between">
          <span className="text-3xl font-bold">
            {(day.visitors ?? 0).toLocaleString("ko-KR")}
            <small className="ml-1 text-base font-medium">명</small>
          </span>
          <span className="text-sm text-[var(--soft)]">
            페이지 조회 {(day.pageviews ?? 0).toLocaleString("ko-KR")}회
          </span>
        </p>
        <div className="visitors-bars" role="group" aria-label="최근 7일 방문자">
          {days.map((item, i) => (
            <button
              key={item.date}
              type="button"
              disabled={item.visitors === null}
              aria-pressed={i === picked}
              aria-label={`${item.date} ${item.visitors === null ? "집계 전" : `방문자 ${item.visitors}명`}`}
              onPointerEnter={() => item.visitors !== null && setPicked(i)}
              onFocus={() => setPicked(i)}
              onClick={() => setPicked(i)}
            >
              <span className="visitors-track">
                <i style={{ height: `${((item.visitors ?? 0) / max) * 100}%` }} />
              </span>
              <span>{i === 6 ? "오늘" : weekday(item.date)}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-[var(--muted)]">매일 오전 9시에 새로 집계합니다</p>
      </div>
    </div>
  );
}
