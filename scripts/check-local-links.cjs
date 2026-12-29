const { createServer } = require("http"),
  next = require("next"),
  assert = require("node:assert/strict");
const { pages, labels } = require("../offline/index.json"),
  forms = require("../offline/catalog.json");
const app = next({ dev: false, hostname: "127.0.0.1" });
(async () => {
  await app.prepare();
  const server = createServer(app.getRequestHandler());
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const origin = "http://127.0.0.1:" + server.address().port;
  try {
    const urls = new Set([
      ...Object.keys(labels),
      ...Object.keys(pages),
      ...forms.map((f) => f.href),
      "/",
      "/sign-pdf",
    ]);
    let links = 0;
    const issues = [],
      targets = new Set();
    async function check(route) {
      const r = await fetch(origin + route, { redirect: "manual" });
      const html = await r.text();
      if (
        r.status !== 200 ||
        !html.includes("<main") ||
        html.includes('id="__next_error__"')
      )
        issues.push([route, r.status, "render"]);
      for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)) {
        links++;
        const u = new URL(href, origin + route);
        if (u.origin !== origin) issues.push([route, href, "external"]);
        else targets.add(u.pathname + u.search);
      }
    }
    const queue = [...urls];
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        while (queue.length) await check(queue.pop());
      }),
    );
    console.log(
      "Routes",
      urls.size,
      "anchors",
      links,
      "destinations",
      targets.size,
      "issues",
      issues.length,
      issues.slice(0, 14),
    );
    for (const path of ["/offline-tools.html", "/preview-placeholder.svg"]) {
      const r = await fetch(origin + path, { method: "HEAD" });
      assert.equal(r.status, 200);
    }
    assert.deepEqual(
      [...targets].filter((t) => !urls.has(t)),
      [],
    );
    assert.equal(issues.length, 0);
  } finally {
    server.close();
    await app.close();
  }
})()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
