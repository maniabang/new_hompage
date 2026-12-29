import { siteMode } from "@/lib/site-mode";
import { recentVisits } from "@/lib/visits";

export const dynamic = "force-dynamic";

export async function GET() {
  if (siteMode() === "hooves") {
    return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  const days = await recentVisits();
  // 방문자마다 통계를 다시 조회하지 않도록 CDN에 잠시 보관한다
  return Response.json(
    { days },
    { headers: { "Cache-Control": `public, max-age=0, s-maxage=${days ? 300 : 60}` } },
  );
}
