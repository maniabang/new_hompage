import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteMode } from "@/lib/site-mode";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file?: string[] }> },
) {
  const { file } = await params;
  if (
    siteMode() !== "hooves" ||
    (file && (file.length !== 1 || !/^(f[1-8]|c[1-5]|p[12])-(480|960)\.webp$/.test(file[0])))
  ) {
    return new Response(null, { status: 404, headers });
  }

  const filename = file?.[0] ?? "index.html";
  const data = await readFile(join(process.cwd(), "src/hooves", filename));
  return new Response(new Uint8Array(data), {
    headers: {
      ...headers,
      // List and item views reuse photos, so let the visitor's browser keep them.
      ...(file && { "Cache-Control": "private, max-age=86400" }),
      "Content-Type": file ? "image/webp" : "text/html; charset=utf-8",
    },
  });
}
