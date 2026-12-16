"use strict";

// The site being extracted is not trusted: its markup, CSS and links must not run
// script in the preview, reach the local network, or exhaust memory.

const assert = require("node:assert/strict");
const http = require("node:http");
const { test } = require("node:test");
const { fetchHtml, collectCss, fetchLogo, tryFetchAsset } = require("./fetch.cjs");
const { renderPreview } = require("./preview.cjs");
const { emitTailwindTheme } = require("./tailwind-theme-emitter.cjs");
const { parseCustomProperties, injectFallbacksOnProps } = require("./var-resolver.cjs");

const PAGE = "https://example.com/";

async function withServer(handler, run) {
  const hits = [];
  const server = http.createServer((req, res) => { hits.push(req.url); handler(req, res); });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    await run(`http://127.0.0.1:${server.address().port}`, hits);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
}

function preview(extra) {
  return renderPreview({
    url: PAGE,
    designMd: "# x",
    pageCopy: {},
    cssMeta: { external: [], preload: [], inline_style_blocks: 0, inline_style_attrs: 0, failed: [] },
    tokens: { name: "X", colors: { text: "#eeeeee", surface: "#111111" }, typography: { body: { fontFamily: "Inter", fontSize: "16px" } } },
    detected: { colors: { hex: [], hex_usage: {}, rgb: [], hsl: [] }, typography: { family: [], size: [], weight: [], line_height: [] }, radii: [], spacing: [] },
    ...extra,
  });
}

test("a script inside the site's logo does not reach the preview as markup", async () => {
  const path = `<path d="${"M0 0h10v10H0z ".repeat(8)}"/>`;
  const html = `<a class="logo" href="/"><svg viewBox="0 0 9 9">${path}${path}<script>window.BAD=1</script></svg></a>`;
  const logo = await fetchLogo(html, PAGE);
  assert.equal(logo.kind, "svg-inline");
  const out = preview({ logo });
  assert.ok(!out.includes("<script>window.BAD"));
  const src = decodeURIComponent(out.match(/<img src="data:image\/svg\+xml;utf8,([^"]+)" alt="logo"/)[1]);
  assert.match(src, /^<svg[^>]* xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(src, /^<svg[^>]* fill="#eeeeee"/);
});

test("a font name cannot close the preview's <style> tag", () => {
  const family = "</style><script>window.BAD=1</script>";
  const out = preview({
    tokens: { name: "X", colors: {}, typography: {} },
    fontFaces: [{ family, src_urls: ["a.woff2"], src_formats: ["woff2"] }],
  });
  assert.ok(!out.includes("<script>window.BAD"));
});

test("a typography value cannot add an attribute to the preview", () => {
  const out = preview({ tokens: { name: "X", colors: {}, typography: { body: { fontFamily: "Inter", fontSize: '16px" onmouseover="BAD' } } } });
  assert.ok(!out.includes('" onmouseover="BAD'));
});

test("a typography value cannot leave the showcase theme block", () => {
  const out = emitTailwindTheme({ typography: { body: { fontFamily: "Inter</style><script>BAD</script>", fontSize: "16px;} body{x:y" } } });
  assert.ok(!out.includes("<script>"));
  assert.equal(out.match(/}/g).length, 1);
});

test("a public page cannot send the extractor into the local network", async () => {
  await withServer((req, res) => res.end("INTERNAL"), async (local, hits) => {
    const html = `<link rel="stylesheet" href="${local}/admin"><link rel="stylesheet" href="http://2130706433/x"><style>@import "${local}/import";</style>`;
    const { css } = await collectCss(html, PAGE);
    await fetchLogo(`<img class="logo" src="${local}/logo.png"><link rel="manifest" href="${local}/manifest.json">`, PAGE);
    assert.deepEqual(hits, []);
    assert.ok(!css.includes("INTERNAL"));
  });
});

test("a page on the local network still loads its own assets", async () => {
  await withServer((req, res) => res.end("a{color:red}"), async (local) => {
    const { css } = await collectCss(`<link rel="stylesheet" href="/a.css">`, `${local}/`);
    assert.match(css, /color:red/);
  });
});

test("a response that is too large is refused", async () => {
  const chunk = Buffer.alloc(1024 * 1024, "a");
  const endless = (req, res) => {
    const write = () => { while (!res.destroyed && res.write(chunk)); };
    res.on("drain", write);
    write();
  };
  await withServer(endless, async (local) => {
    await assert.rejects(fetchHtml(local), /maxContentLength/);
    await assert.rejects(tryFetchAsset(`${local}/a.css`), /maxContentLength/);
  });
});

test("a CSS variable that refers to itself, or doubles at each step, does not hang", () => {
  const self = parseCustomProperties(":root{--a: 1px var(--a);}");
  assert.equal(injectFallbacksOnProps({ padding: "var(--a)" }, self).padding, "var(--a, 1px var(--a))");

  const chain = Array.from({ length: 40 }, (_, i) => `--v${i}: var(--v${i + 1}) var(--v${i + 1});`).join("");
  const scopes = parseCustomProperties(`:root{${chain}--v40: 1px;}`);
  assert.ok(injectFallbacksOnProps({ margin: "var(--v0)" }, scopes).margin.length < 10000);
});
