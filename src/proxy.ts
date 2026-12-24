import { NextRequest, NextResponse } from "next/server";
import { siteMode } from "@/lib/site-mode";

export function proxy(request: NextRequest) {
  if (siteMode() !== "hooves") return NextResponse.next();
  if (request.nextUrl.pathname === "/") {
    const target = request.nextUrl.clone();
    target.pathname = "/campaign";
    return NextResponse.rewrite(target);
  }
  // Every other matched path is a portfolio icon or share image.
  return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}

export const config = {
  matcher: ["/", "/icon", "/apple-icon", "/opengraph-image", "/twitter-image", "/favicon.svg"],
};
