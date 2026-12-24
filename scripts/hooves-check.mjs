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
  ["Shop", "Archive", "Brand", "Account", "Bag"]);
assert.doesNotMatch(html, /<a [^>]*class="tab"|product\/search|>Search</i);
assert.doesNotMatch(html, /id="(?:close|toggle)"|<form|<input|playback\(/);
const links = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(links).size, 15);
for (const link of links) assert.equal(new URL(link).origin, "https://hooves.kr");
assert.doesNotMatch(html, /class="notice"|id="hint"|[→←↗]/);
assert.doesNotMatch(html, /process\.env|SESSION_SECRET|DATABASE_URL|SUPABASE_SERVICE_ROLE_KEY/);
for (const port of [4341, 4342]) {
  const expected = port === 4341 ? 200 : 404;
  await check(port, "/campaign", expected);
  await check(port, "/campaign/index.html", 404);
  for (const frame of [0, 1, 2, 3, 4, 5, 6]) {
    for (const width of frame < 4 ? [480, 768] : [508]) {
      const result = await check(port, "/campaign/" + frame + "-" + width + ".webp", expected);
      if (expected === 200) {
        assert.equal(result.headers.get("content-type"), "image/webp");
        assert.match(result.headers.get("cache-control"), /no-store/);
        assert.ok((await result.arrayBuffer()).byteLength > 10000);
      }
    }
  }
  for (const path of ["/cutdesk", "/api/workspace", "/api/assets", "/api/export", "/api/session", "/brand/thetent-icon.png"]) {
    await check(port, path, 404);
  }
  for (const path of ["/icon", "/apple-icon", "/opengraph-image", "/twitter-image", "/favicon.svg"]) {
    await check(port, path, port === 4342 ? 200 : 404);
  }
}
const home = await (await check(4342, "/?hooves=true", 200)).text();
assert.match(home, /<title>이광훈/);
for (const id of ["work", "skills", "projects", "contact"]) assert.ok(home.includes('id="' + id + '"'), id);
console.log("PASS: two modes, query isolation, campaign files, removed workspace");
