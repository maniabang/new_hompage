// Start the same production build on loopback ports 4341 and 4342 as documented.
import assert from "node:assert/strict";

async function check(port, path, status) {
  const response = await fetch("http://127.0.0.1:" + port + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, status, port + path + " status " + response.status);
  return response;
}

const demo = await check(4341, "/?hooves=false", 200);
assert.match(demo.headers.get("cache-control"), /no-store/);
assert.match(demo.headers.get("x-robots-tag"), /noindex/);
const html = await demo.text();
assert.deepEqual([...html.matchAll(/<button class="tab" data-panel="([^"]+)"/g)].map(m => m[1]),
  ["Shop", "Archive", "Account", "Bag"]);
assert.doesNotMatch(html, /<a [^>]*class="tab"|product\/search|>Search</i);
// The sample login and signup forms must have nowhere to send what people type, and must say so.
assert.doesNotMatch(html, /<form[^>]*\saction=|formaction=|fetch\(|XMLHttpRequest|sendBeacon|WebSocket\(/);
assert.match(html, /입력한 내용은 저장하거나 보내지 않습니다/);
assert.match(html, /제안 시안/);
const outside = [...html.matchAll(/<a [^>]*href="(https[^"]+)"/g)].map(match => new URL(match[1]).hostname);
assert.deepEqual([...new Set(outside)].sort(), ["www.instagram.com"]);
assert.doesNotMatch(html, /process\.env|SESSION_SECRET|DATABASE_URL|SUPABASE_SERVICE_ROLE_KEY/);
for (const port of [4341, 4342]) {
  const expected = port === 4341 ? 200 : 404;
  await check(port, "/campaign", expected);
  await check(port, "/campaign/index.html", 404);
  const photos = ["f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "c1", "c2", "c3", "c4", "c5", "p1", "p2"];
  await Promise.all(photos.flatMap(photo => [480, 960].map(async width => {
    const result = await check(port, "/campaign/" + photo + "-" + width + ".webp", expected);
    if (expected === 200) {
      assert.equal(result.headers.get("content-type"), "image/webp");
      assert.match(result.headers.get("cache-control"), /max-age=86400/);
      assert.ok((await result.arrayBuffer()).byteLength > 5000);
    }
  })));
  await check(port, "/campaign/0-480.webp", 404);
  for (const path of ["/cutdesk", "/api/workspace", "/api/assets", "/api/export", "/api/session", "/brand/thetent-icon.png"]) {
    await check(port, path, 404);
  }
  for (const path of ["/icon", "/apple-icon", "/opengraph-image", "/twitter-image", "/favicon.svg", "/api/visits"]) {
    await check(port, path, port === 4342 ? 200 : 404);
  }
}
const home = await (await check(4342, "/?hooves=true", 200)).text();
assert.match(home, /<title>기획하고, 직접 만듭니다/);
assert.ok(!home.includes("이광훈"));
for (const id of ["work", "skills", "projects", "contact"]) assert.ok(home.includes('id="' + id + '"'), id);
console.log("PASS: two modes, query isolation, campaign files, removed workspace");
