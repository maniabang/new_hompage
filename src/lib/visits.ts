export type VisitDay = {
  /** UTC 날짜(YYYY-MM-DD). Vercel 통계와 같은 기준이라 한국 시간 오전 9시에 바뀐다 */
  date: string;
  /** 집계를 켜기 전 날짜는 null */
  visitors: number | null;
  pageviews: number | null;
};

const PROJECT_ID = "prj_oQnJqSfzDVkPTC0tMgDMeHXKU9Bf";
const TEAM_ID = "team_EGpwGAwQI6p5X4EiZYFa3sC1";
const STARTED_ON = "2026-12-29";
const DAY = 86_400_000;

type Row = { timestamp: string; visitors: number; pageviews: number };

/** 최근 7일 방문자. 토큰이 없거나 조회에 실패하면 null */
export async function recentVisits(now = Date.now()): Promise<VisitDay[] | null> {
  const token = process.env.VISITS_TOKEN;
  if (!token) return null;

  const dates = Array.from({ length: 7 }, (_, i) =>
    new Date(now - (6 - i) * DAY).toISOString().slice(0, 10),
  );
  const query = new URLSearchParams({
    projectId: PROJECT_ID,
    teamId: TEAM_ID,
    since: dates[0],
    until: dates[6],
    by: "day",
  });

  try {
    const response = await fetch(
      `https://api.vercel.com/v1/query/web-analytics/visits/aggregate?${query}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) {
      console.error("visits: Vercel API", response.status);
      return null;
    }
    const { data } = (await response.json()) as { data: Row[] };
    const rows = new Map(data.map((row) => [row.timestamp.slice(0, 10), row]));
    return dates.map((date) => {
      if (date < STARTED_ON) return { date, visitors: null, pageviews: null };
      const row = rows.get(date);
      return { date, visitors: row?.visitors ?? 0, pageviews: row?.pageviews ?? 0 };
    });
  } catch (error) {
    console.error("visits:", error instanceof Error ? error.name : "failed");
    return null;
  }
}
