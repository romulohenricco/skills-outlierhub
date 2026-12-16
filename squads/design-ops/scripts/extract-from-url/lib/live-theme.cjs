"use strict";

const { detectDefaultTheme } = require("./extractors.cjs");
const { fetchHtml, tryFetchAsset } = require("./fetch.cjs");

async function detectLiveThemeDefault(sourceUrl) {
  try {
    const { html } = await fetchHtml(sourceUrl);
    const css = await fetchLinkedCss(html, sourceUrl);
    return detectDefaultTheme(html, css);
  } catch {
    return null;
  }
}

async function fetchLinkedCss(html, sourceUrl) {
  const links = extractStylesheetHrefs(html).slice(0, 8);
  const chunks = [];
  for (const href of links) {
    try {
      const url = new URL(href, sourceUrl).toString();
      const { data } = await tryFetchAsset(url, { pageUrl: sourceUrl });
      chunks.push(String(data || ""));
    } catch {
      // Best effort: one blocked stylesheet should not make theme inference fail.
    }
  }
  return chunks.join("\n\n");
}

function extractStylesheetHrefs(html) {
  const hrefs = [];
  const linkRe = /<link\b[^>]*>/gi;
  let match;
  while ((match = linkRe.exec(html)) !== null) {
    const tag = match[0];
    if (!/\brel\s*=\s*["'][^"']*stylesheet[^"']*["']/i.test(tag)) continue;
    const href = tag.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
    if (href) hrefs.push(href);
  }
  return hrefs;
}

module.exports = {
  detectLiveThemeDefault,
  extractStylesheetHrefs,
  fetchLinkedCss,
};
